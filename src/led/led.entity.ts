// src/led/led.entity.ts
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Led {
  @PrimaryGeneratedColumn()
  idLed: number;

  @Column()
  nombreSala: string;

  @Column()
  estado: 'on' | 'off';
}
