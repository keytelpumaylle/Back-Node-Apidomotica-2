import { Controller, Post, Body, Get, Param, Patch } from '@nestjs/common';
import { LedService } from './led.service';
import { CreateLedDto } from './dto/create-led.dto';
import { UpdateLedDto } from './dto/update-led.dto';
import { ApiTags, ApiOperation, ApiParam } from '@nestjs/swagger';

@ApiTags('led') // Agrupa todos los endpoints en Swagger bajo la etiqueta "led"
@Controller('led')
export class LedController {
  constructor(private readonly ledService: LedService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo LED' })
  create(@Body() createLedDto: CreateLedDto) {
    return this.ledService.create(createLedDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los LEDs' })
  findAll() {
    return this.ledService.findAll();
  }

  @Patch('nombre/:nombre')
    @ApiOperation({ summary: 'Actualizar estado por nombre de sala' })
    @ApiParam({ name: 'nombre', description: 'Nombre de la sala (mayús/minús)' })
    updateEstadoByNombre(@Param('nombre') nombre: string, @Body() dto: UpdateLedDto) {
    return this.ledService.updateEstadoByNombre(nombre, dto);
    }
}
