import { Injectable } from '@nestjs/common';

@Injectable()
export class CalificacionGuiaService {
  private calificaciones = [
    { id: 1, guiaId: 1, usuarioId: 2, puntuacion: 5, comentario: 'Excelente experiencia' },
    { id: 2, guiaId: 2, usuarioId: 1, puntuacion: 4, comentario: 'Muy buen servicio' },
  ];

  findAll() {
    return this.calificaciones;
  }

  findOne(id: number) {
    return this.calificaciones.find(c => c.id === id) || { message: `Calificación ${id} no encontrada` };
  }

  create(createCalificacionDto: any) {
    const newId = Math.max(...this.calificaciones.map(c => c.id)) + 1;
    const newCalificacion = { id: newId, ...createCalificacionDto };
    this.calificaciones.push(newCalificacion);
    return newCalificacion;
  }

  update(id: number, updateCalificacionDto: any) {
    const index = this.calificaciones.findIndex(c => c.id === id);
    if (index !== -1) {
      this.calificaciones[index] = { ...this.calificaciones[index], ...updateCalificacionDto };
      return this.calificaciones[index];
    }
    return { message: `Calificación ${id} no encontrada` };
  }

  remove(id: number) {
    const index = this.calificaciones.findIndex(c => c.id === id);
    if (index !== -1) {
      const removed = this.calificaciones.splice(index, 1);
      return { message: `Calificación ${id} eliminada`, calificacion: removed[0] };
    }
    return { message: `Calificación ${id} no encontrada` };
  }
}
