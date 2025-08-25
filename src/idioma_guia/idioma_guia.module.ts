import { Module } from '@nestjs/common';
import { IdiomaGuiaService } from './idioma_guia.service';
import { IdiomaGuiaController } from './idioma_guia.controller';

@Module({
  controllers: [IdiomaGuiaController],
  providers: [IdiomaGuiaService],
})
export class IdiomaGuiaModule {}
