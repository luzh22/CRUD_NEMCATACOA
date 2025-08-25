import { PartialType } from '@nestjs/mapped-types';
import { CreateFestividadDto } from './create-festividad.dto';

export class UpdateFestividadDto extends PartialType(CreateFestividadDto) {}
