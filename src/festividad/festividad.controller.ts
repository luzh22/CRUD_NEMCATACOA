import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { FestividadService } from './festividad.service';
import { CreateFestividadDto } from './dto/create-festividad.dto';
import { UpdateFestividadDto } from './dto/update-festividad.dto';

@Controller('festividad')
export class FestividadController {
  constructor(private readonly festividadService: FestividadService) {}

  @Post()
  create(@Body() createFestividadDto: CreateFestividadDto) {
    return this.festividadService.create(createFestividadDto);
  }

  @Get()
  findAll() {
    return this.festividadService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.festividadService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateFestividadDto: UpdateFestividadDto) {
    return this.festividadService.update(+id, updateFestividadDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.festividadService.remove(+id);
  }
}
