import { ApiProperty } from '@nestjs/swagger';

export class CreateLedDto {
  @ApiProperty({ example: 'Sala', description: 'Nombre de la sala donde se encuentra el LED' })
  nombreSala: string;

  @ApiProperty({ example: 'on', enum: ['on', 'off'], description: 'Estado inicial del LED' })
  estado: 'on' | 'off';
}
