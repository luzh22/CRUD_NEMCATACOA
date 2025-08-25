import { Test, TestingModule } from '@nestjs/testing';
import { IdiomaGuiaController } from './idioma_guia.controller';
import { IdiomaGuiaService } from './idioma_guia.service';

describe('IdiomaGuiaController', () => {
  let controller: IdiomaGuiaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IdiomaGuiaController],
      providers: [IdiomaGuiaService],
    }).compile();

    controller = module.get<IdiomaGuiaController>(IdiomaGuiaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
