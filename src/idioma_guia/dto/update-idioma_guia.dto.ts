import { PartialType } from '@nestjs/mapped-types';
import { CreateIdiomaGuiaDto } from './create-idioma_guia.dto';

export class UpdateIdiomaGuiaDto extends PartialType(CreateIdiomaGuiaDto) {}
