import { Injectable } from '@nestjs/common';

@Injectable()
export class CarritoCompraService {
  private carritos = [
    { id: 1, usuarioId: 1, productos: [1, 2], total: 50000 },
    { id: 2, usuarioId: 2, productos: [3], total: 20000 },
  ];

  findAll() {
    return this.carritos;
  }

  findOne(id: number) {
    return this.carritos.find(c => c.id === id) || { message: `Carrito ${id} no encontrado` };
  }

  create(createCarritoDto: any) {
    const newId = Math.max(...this.carritos.map(c => c.id)) + 1;
    const newCarrito = { id: newId, ...createCarritoDto };
    this.carritos.push(newCarrito);
    return newCarrito;
  }

  update(id: number, updateCarritoDto: any) {
    const index = this.carritos.findIndex(c => c.id === id);
    if (index !== -1) {
      this.carritos[index] = { ...this.carritos[index], ...updateCarritoDto };
      return this.carritos[index];
    }
    return { message: `Carrito ${id} no encontrado` };
  }

  remove(id: number) {
    const index = this.carritos.findIndex(c => c.id === id);
    if (index !== -1) {
      const removed = this.carritos.splice(index, 1);
      return { message: `Carrito ${id} eliminado`, carrito: removed[0] };
    }
    return { message: `Carrito ${id} no encontrado` };
  }
}

