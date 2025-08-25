import { Test, TestingModule } from '@nestjs/testing';
import { CarritoCompraController } from './carrito_compra.controller';
import { CarritoCompraService } from './carrito_compra.service';

describe('CarritoCompraController', () => {
  let controller: CarritoCompraController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CarritoCompraController],
      providers: [CarritoCompraService],
    }).compile();

    controller = module.get<CarritoCompraController>(CarritoCompraController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
