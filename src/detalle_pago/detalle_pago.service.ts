import { Injectable } from '@nestjs/common';

@Injectable()
export class DetallePagoService {
  private detalles = [
    { id: 1, ordenId: 1, metodo: 'Tarjeta', monto: 50000, fecha: '2024-08-01' },
    { id: 2, ordenId: 2, metodo: 'Efectivo', monto: 20000, fecha: '2024-08-02' },
  ];

  findAll() {
    return this.detalles;
  }

  findOne(id: number) {
    return this.detalles.find(d => d.id === id) || { message: `DetallePago ${id} no encontrado` };
  }

  create(createDetalleDto: any) {
    const newId = Math.max(...this.detalles.map(d => d.id)) + 1;
    const newDetalle = { id: newId, fecha: new Date().toISOString().split('T')[0], ...createDetalleDto };
    this.detalles.push(newDetalle);
    return newDetalle;
  }

  update(id: number, updateDetalleDto: any) {
    const index = this.detalles.findIndex(d => d.id === id);
    if (index !== -1) {
      this.detalles[index] = { ...this.detalles[index], ...updateDetalleDto };
      return this.detalles[index];
    }
    return { message: `DetallePago ${id} no encontrado` };
  }

  remove(id: number) {
    const index = this.detalles.findIndex(d => d.id === id);
    if (index !== -1) {
      const removed = this.detalles.splice(index, 1);
      return { message: `DetallePago ${id} eliminado`, detalle: removed[0] };
    }
    return { message: `DetallePago ${id} no encontrado` };
  }
}

