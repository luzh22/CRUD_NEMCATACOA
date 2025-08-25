import { Test, TestingModule } from '@nestjs/testing';
import { CalificacionGuiaService } from './calificacion_guia.service';

describe('CalificacionGuiaService', () => {
  let service: CalificacionGuiaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CalificacionGuiaService],
    }).compile();

    service = module.get<CalificacionGuiaService>(CalificacionGuiaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
