import { Exclude } from 'class-transformer';

export class UserResponseDto {
    id: number;
    name: string;
    email: string;

    @Exclude()
    password?: string;

    @Exclude()
    createdAt?: Date;

    @Exclude()
    updatedAt?: Date;

    constructor(partial: Partial<UserResponseDto>) {
        Object.assign(this, partial);
    }
}
