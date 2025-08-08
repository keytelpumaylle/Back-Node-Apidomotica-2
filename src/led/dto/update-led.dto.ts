import { ApiProperty } from '@nestjs/swagger';

export class UpdateLedDto {
  @ApiProperty({ example: 'off', enum: ['on', 'off'], description: 'Nuevo estado del LED' })
  estado: 'on' | 'off';
}
