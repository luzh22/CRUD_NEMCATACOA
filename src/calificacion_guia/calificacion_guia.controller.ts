import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CalificacionGuiaService } from './calificacion_guia.service';
import { CreateCalificacionGuiaDto } from './dto/create-calificacion_guia.dto';
import { UpdateCalificacionGuiaDto } from './dto/update-calificacion_guia.dto';

@Controller('calificacion-guia')
export class CalificacionGuiaController {
  constructor(private readonly calificacionGuiaService: CalificacionGuiaService) {}

  @Post()
  create(@Body() createCalificacionGuiaDto: CreateCalificacionGuiaDto) {
    return this.calificacionGuiaService.create(createCalificacionGuiaDto);
  }

  @Get()
  findAll() {
    return this.calificacionGuiaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.calificacionGuiaService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCalificacionGuiaDto: UpdateCalificacionGuiaDto) {
    return this.calificacionGuiaService.update(+id, updateCalificacionGuiaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.calificacionGuiaService.remove(+id);
  }
}
