import { Test, TestingModule } from '@nestjs/testing';
import { CalificacionGuiaController } from './calificacion_guia.controller';
import { CalificacionGuiaService } from './calificacion_guia.service';

describe('CalificacionGuiaController', () => {
  let controller: CalificacionGuiaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CalificacionGuiaController],
      providers: [CalificacionGuiaService],
    }).compile();

    controller = module.get<CalificacionGuiaController>(CalificacionGuiaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
