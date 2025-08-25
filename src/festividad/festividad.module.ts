import { Module } from '@nestjs/common';
import { FestividadService } from './festividad.service';
import { FestividadController } from './festividad.controller';

@Module({
  controllers: [FestividadController],
  providers: [FestividadService],
})
export class FestividadModule {}
