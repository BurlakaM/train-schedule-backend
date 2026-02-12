import {IsNotEmpty, IsString, Length} from 'class-validator';

export class CreateTrainDto {
    @IsString()
    @IsNotEmpty()
    @Length(2, 10)
    number: string;

    @IsString()
    @IsNotEmpty()
    @Length(2, 30)
    departure: string;

    @IsString()
    @IsNotEmpty()
    @Length(2, 30)
    arrival: string;

    @IsString()
    @IsNotEmpty()
    @Length(2, 30)
    time: string;
}
