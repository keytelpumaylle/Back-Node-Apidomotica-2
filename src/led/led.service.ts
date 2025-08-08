// src/led/led.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Led } from './led.entity';
import { CreateLedDto } from './dto/create-led.dto';
import { UpdateLedDto } from './dto/update-led.dto';

@Injectable()
export class LedService {
  constructor(
    @InjectRepository(Led)
    private ledRepository: Repository<Led>,
  ) {}

  create(dto: CreateLedDto) {
    const nuevoLed = this.ledRepository.create(dto);
    return this.ledRepository.save(nuevoLed);
  }

  findAll() {
    return this.ledRepository.find();
  }

  async updateEstadoByNombre(nombreSala: string, dto: UpdateLedDto) {
    const led = await this.ledRepository
      .createQueryBuilder('led')
      .where('LOWER(led.nombreSala) = LOWER(:nombre)', { nombre: nombreSala })
      .getOne();

    if (!led) throw new Error(`No se encontró la sala: ${nombreSala}`);

    led.estado = dto.estado;
    return this.ledRepository.save(led);
  }
}
