import { Test, TestingModule } from '@nestjs/testing';
import { FestividadController } from './festividad.controller';
import { FestividadService } from './festividad.service';

describe('FestividadController', () => {
  let controller: FestividadController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FestividadController],
      providers: [FestividadService],
    }).compile();

    controller = module.get<FestividadController>(FestividadController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
