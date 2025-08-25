import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { IdiomaGuiaService } from './idioma_guia.service';
import { CreateIdiomaGuiaDto } from './dto/create-idioma_guia.dto';
import { UpdateIdiomaGuiaDto } from './dto/update-idioma_guia.dto';

@Controller('idioma-guia')
export class IdiomaGuiaController {
  constructor(private readonly idiomaGuiaService: IdiomaGuiaService) {}

  @Post()
  create(@Body() createIdiomaGuiaDto: CreateIdiomaGuiaDto) {
    return this.idiomaGuiaService.create(createIdiomaGuiaDto);
  }

  @Get()
  findAll() {
    return this.idiomaGuiaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.idiomaGuiaService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateIdiomaGuiaDto: UpdateIdiomaGuiaDto) {
    return this.idiomaGuiaService.update(+id, updateIdiomaGuiaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.idiomaGuiaService.remove(+id);
  }
}
