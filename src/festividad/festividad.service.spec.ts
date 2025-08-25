import { Test, TestingModule } from '@nestjs/testing';
import { FestividadService } from './festividad.service';

describe('FestividadService', () => {
  let service: FestividadService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FestividadService],
    }).compile();

    service = module.get<FestividadService>(FestividadService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
