import {ForbiddenException, Injectable} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Repository} from 'typeorm';
import {Train} from './trains.entity';
import {User} from '../users/users.entity';
import {plainToInstance} from 'class-transformer';
import {TrainResponseDto} from './dto/train-response.dto';
import {UserResponseDto} from '../users/dto/user-response.dto';

@Injectable()
export class TrainsService {
    constructor(
        @InjectRepository(Train)
        private repo: Repository<Train>,
    ) {
    }

    async findAll(query: any) {
        const qb = this.repo.createQueryBuilder('train')
            .leftJoinAndSelect('train.user', 'user');

        if (query.search) {
            qb.andWhere(
                `train.number ILIKE :search
       OR train.departure ILIKE :search
       OR train.arrival ILIKE :search`,
                { search: `%${query.search}%` },
            );
        }

        const sortField = query.sort || 'id';
        const order = query.order || 'DESC';

        qb.orderBy(`train.${sortField}`, order);

        const page = parseInt(query.page || '1');
        const limit = parseInt(query.limit || '10');

        qb.skip((page - 1) * limit).take(limit);

        const [data, total] = await qb.getManyAndCount();

        // сериалізуємо
        const serialized = data.map(train =>
            plainToInstance(TrainResponseDto, {
                ...train,
                user: plainToInstance(UserResponseDto, train.user),
            }),
        );

        return {
            data: serialized,
            total,
            page,
            lastPage: Math.ceil(total / limit),
        };
    }

    async findOne(id: number) {
        const train = await this.repo.findOne({
            where: { id },
            relations: ['user'],
        });

        if (!train) return null;

        return plainToInstance(TrainResponseDto, {
            ...train,
            user: plainToInstance(UserResponseDto, train.user),
        });
    }

    create(data: Partial<Train>, user: User) {
        const train = this.repo.create({ ...data, user });
        return this.repo.save(train).then(saved =>
            plainToInstance(TrainResponseDto, {
                ...saved,
                user: plainToInstance(UserResponseDto, saved.user),
            }),
        );
    }

    async update(id: number, data: Partial<Train>, user: User) {
        const train = await this.findOne(id);

        if (train.user.id !== user.id) throw new ForbiddenException('Access denied');

        await this.repo.update(id, data);
        return await this.findOne(id);
    }

    async delete(id: number, user: User) {
        const train = await this.findOne(id);

        if (train.user.id !== user.id) throw new ForbiddenException('Access denied');

        await this.repo.delete(id);
        return { success: true };
    }
}
