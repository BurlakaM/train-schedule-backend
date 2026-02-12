import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import {plainToInstance} from "class-transformer";
import {UserResponseDto} from "../users/dto/user-response.dto";

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) {}

    async register(name: string, email: string, password: string) {
        const hash = await bcrypt.hash(password, 10);
        return this.usersService.create(name, email, hash);
    }


    async login(email: string, password: string) {
        const user = await this.usersService.findByEmail(email);

        if (!user) throw new UnauthorizedException();

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) throw new UnauthorizedException();

        return {
            access_token: this.jwtService.sign({
                sub: user.id,
                email: user.email,
            }),
            user: plainToInstance(UserResponseDto, user),
        };
    }
}
