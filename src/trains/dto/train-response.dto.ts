import { UserResponseDto } from '../../users/dto/user-response.dto';

export class TrainResponseDto {
    id: number;
    number: string;
    departure: string;
    arrival: string;
    time: string;
    user: UserResponseDto;

    constructor(partial: Partial<TrainResponseDto>) {
        Object.assign(this, partial);
    }
}
