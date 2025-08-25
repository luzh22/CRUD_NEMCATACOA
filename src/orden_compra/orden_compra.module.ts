import { Module } from '@nestjs/common';
import { OrdenCompraService } from './orden_compra.service';
import { OrdenCompraController } from './orden_compra.controller';

@Module({
  controllers: [OrdenCompraController],
  providers: [OrdenCompraService],
})
export class OrdenCompraModule {}
