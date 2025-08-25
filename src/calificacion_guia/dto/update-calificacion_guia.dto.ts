import { PartialType } from '@nestjs/mapped-types';
import { CreateCalificacionGuiaDto } from './create-calificacion_guia.dto';

export class UpdateCalificacionGuiaDto extends PartialType(CreateCalificacionGuiaDto) {}
