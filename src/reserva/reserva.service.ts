import { Injectable } from '@nestjs/common';

@Injectable()
export class ReservaService {
  private reservas = [
    { id: 1, usuarioId: 1, guiaId: 2, fecha: '2024-08-10', estado: 'pendiente' },
    { id: 2, usuarioId: 2, guiaId: 1, fecha: '2024-08-15', estado: 'confirmada' },
  ];

  findAll() {
    return this.reservas;
  }

  findOne(id: number) {
    return this.reservas.find(r => r.id === id) || { message: `Reserva ${id} no encontrada` };
  }

  create(createReservaDto: any) {
    const newId = Math.max(...this.reservas.map(r => r.id)) + 1;
    const newReserva = { id: newId, estado: 'pendiente', ...createReservaDto };
    this.reservas.push(newReserva);
    return newReserva;
  }

  update(id: number, updateReservaDto: any) {
    const index = this.reservas.findIndex(r => r.id === id);
    if (index !== -1) {
      this.reservas[index] = { ...this.reservas[index], ...updateReservaDto };
      return this.reservas[index];
    }
    return { message: `Reserva ${id} no encontrada` };
  }

  remove(id: number) {
    const index = this.reservas.findIndex(r => r.id === id);
    if (index !== -1) {
      const removed = this.reservas.splice(index, 1);
      return { message: `Reserva ${id} eliminada`, reserva: removed[0] };
    }
    return { message: `Reserva ${id} no encontrada` };
  }
}
