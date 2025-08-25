import { Test, TestingModule } from '@nestjs/testing';
import { CarritoCompraService } from './carrito_compra.service';

describe('CarritoCompraService', () => {
  let service: CarritoCompraService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CarritoCompraService],
    }).compile();

    service = module.get<CarritoCompraService>(CarritoCompraService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
