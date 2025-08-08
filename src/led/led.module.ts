// src/led/led.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Led } from './led.entity';
import { LedService } from './led.service';
import { LedController } from './led.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Led])],
  providers: [LedService],
  controllers: [LedController],
})
export class LedModule {}
