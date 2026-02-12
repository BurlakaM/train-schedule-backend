import {
    Controller,
    Get,
    Post,
    Body,
    UseGuards,
    Request,
    Param,
    Delete,
    Put,
    Query
} from '@nestjs/common';
import {TrainsService} from './trains.service';
import {JwtAuthGuard} from '../auth/jwt-auth.guard';
import {QueryTrainDto} from './dto/query-train.dto';
import {CreateTrainDto} from './dto/create-train.dto';
import {UpdateTrainDto} from "./dto/update-train.dto";

@Controller('trains')
export class TrainsController {
    constructor(private trainsService: TrainsService) {
    }

    @Get()
    findAll(@Query() query: QueryTrainDto) {
        return this.trainsService.findAll(query);
    }

    @Get(':id')
    findOne(@Param('id') id: number) {
        return this.trainsService.findOne(id);
    }

    @Post()
    @UseGuards(JwtAuthGuard)
    create(
        @Body() dto: CreateTrainDto,
        @Request() req: any,
    ) {
        return this.trainsService.create(dto, req.user);
    }

    @Put(':id')
    @UseGuards(JwtAuthGuard)
    update(
        @Param('id') id: number,
        @Body() dto: UpdateTrainDto,
        @Request() req: any,
    ) {
        return this.trainsService.update(id, dto, req.user);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    delete(
        @Param('id') id: number,
        @Request() req: any,
    ) {
        return this.trainsService.delete(id, req.user);
    }
}
