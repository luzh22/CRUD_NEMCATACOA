import { Injectable } from '@nestjs/common';

@Injectable()
export class OrdenCompraService {
  private ordenes = [
    { id: 1, usuarioId: 1, carritoId: 1, total: 50000, estado: 'pagado' },
    { id: 2, usuarioId: 2, carritoId: 2, total: 20000, estado: 'pendiente' },
  ];

  findAll() {
    return this.ordenes;
  }

  findOne(id: number) {
    return this.ordenes.find(o => o.id === id) || { message: `Orden ${id} no encontrada` };
  }

  create(createOrdenDto: any) {
    const newId = Math.max(...this.ordenes.map(o => o.id)) + 1;
    const newOrden = { id: newId, estado: 'pendiente', ...createOrdenDto };
    this.ordenes.push(newOrden);
    return newOrden;
  }

  update(id: number, updateOrdenDto: any) {
    const index = this.ordenes.findIndex(o => o.id === id);
    if (index !== -1) {
      this.ordenes[index] = { ...this.ordenes[index], ...updateOrdenDto };
      return this.ordenes[index];
    }
    return { message: `Orden ${id} no encontrada` };
  }

  remove(id: number) {
    const index = this.ordenes.findIndex(o => o.id === id);
    if (index !== -1) {
      const removed = this.ordenes.splice(index, 1);
      return { message: `Orden ${id} eliminada`, orden: removed[0] };
    }
    return { message: `Orden ${id} no encontrada` };
  }
}

