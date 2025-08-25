import { Module } from '@nestjs/common';
import { CalificacionGuiaService } from './calificacion_guia.service';
import { CalificacionGuiaController } from './calificacion_guia.controller';

@Module({
  controllers: [CalificacionGuiaController],
  providers: [CalificacionGuiaService],
})
export class CalificacionGuiaModule {}
