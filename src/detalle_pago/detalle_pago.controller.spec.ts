import { Test, TestingModule } from '@nestjs/testing';
import { DetallePagoController } from './detalle_pago.controller';
import { DetallePagoService } from './detalle_pago.service';

describe('DetallePagoController', () => {
  let controller: DetallePagoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DetallePagoController],
      providers: [DetallePagoService],
    }).compile();

    controller = module.get<DetallePagoController>(DetallePagoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
