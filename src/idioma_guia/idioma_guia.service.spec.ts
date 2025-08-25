import { Test, TestingModule } from '@nestjs/testing';
import { IdiomaGuiaService } from './idioma_guia.service';

describe('IdiomaGuiaService', () => {
  let service: IdiomaGuiaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IdiomaGuiaService],
    }).compile();

    service = module.get<IdiomaGuiaService>(IdiomaGuiaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
