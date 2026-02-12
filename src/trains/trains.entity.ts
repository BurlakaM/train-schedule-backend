import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
} from 'typeorm';
import { User } from '../users/users.entity';

@Entity()
export class Train {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    number: string;

    @Column()
    departure: string;

    @Column()
    arrival: string;

    @Column()
    time: string;

    @ManyToOne(() => User)
    user: User;
}
