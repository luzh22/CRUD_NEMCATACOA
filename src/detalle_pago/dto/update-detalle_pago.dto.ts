import { PartialType } from '@nestjs/mapped-types';
import { CreateDetallePagoDto } from './create-detalle_pago.dto';

export class UpdateDetallePagoDto extends PartialType(CreateDetallePagoDto) {}
