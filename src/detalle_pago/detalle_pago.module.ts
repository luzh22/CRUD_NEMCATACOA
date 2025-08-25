import { Module } from '@nestjs/common';
import { DetallePagoService } from './detalle_pago.service';
import { DetallePagoController } from './detalle_pago.controller';

@Module({
  controllers: [DetallePagoController],
  providers: [DetallePagoService],
})
export class DetallePagoModule {}
