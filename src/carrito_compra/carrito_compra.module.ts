import { Module } from '@nestjs/common';
import { CarritoCompraService } from './carrito_compra.service';
import { CarritoCompraController } from './carrito_compra.controller';

@Module({
  controllers: [CarritoCompraController],
  providers: [CarritoCompraService],
})
export class CarritoCompraModule {}
