import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DetallePagoService } from './detalle_pago.service';
import { CreateDetallePagoDto } from './dto/create-detalle_pago.dto';
import { UpdateDetallePagoDto } from './dto/update-detalle_pago.dto';

@Controller('detalle-pago')
export class DetallePagoController {
  constructor(private readonly detallePagoService: DetallePagoService) {}

  @Post()
  create(@Body() createDetallePagoDto: CreateDetallePagoDto) {
    return this.detallePagoService.create(createDetallePagoDto);
  }

  @Get()
  findAll() {
    return this.detallePagoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.detallePagoService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDetallePagoDto: UpdateDetallePagoDto) {
    return this.detallePagoService.update(+id, updateDetallePagoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.detallePagoService.remove(+id);
  }
}
