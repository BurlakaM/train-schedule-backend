import { Module } from '@nestjs/common';
import { TrainsService } from './trains.service';
import { TrainsController } from './trains.controller';
import {Train} from "./trains.entity";
import {TypeOrmModule} from "@nestjs/typeorm";

@Module({
  imports: [TypeOrmModule.forFeature([Train])],
  providers: [TrainsService],
  controllers: [TrainsController]
})
export class TrainsModule {}
