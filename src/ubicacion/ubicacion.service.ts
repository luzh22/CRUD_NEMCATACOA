import { Injectable } from '@nestjs/common';

@Injectable()
export class UbicacionService {
  private ubicaciones = [
    { 
      id: 1, 
      nombre: 'Centro Histórico de Cartagena',
      departamento: 'Bolívar',
      ciudad: 'Cartagena',
      direccion: 'Plaza de la Aduana, Centro Histórico',
      latitud: 10.4215,
      longitud: -75.5514,
      descripcion: 'Patrimonio Mundial de la UNESCO, fortificaciones coloniales del siglo XVI',
      activa: true
    }
  ];

  findAll() {
    return this.ubicaciones;
  }

  findOne(id: number) {
    return this.ubicaciones.find(ubicacion => ubicacion.id === id) || 
           { message: `Ubicación con ID ${id} no encontrada` };
  }

  create(createUbicacionDto: any) {
    const newId = Math.max(...this.ubicaciones.map(u => u.id)) + 1;
    const newUbicacion = { 
      id: newId, 
      activa: true,
      ...createUbicacionDto 
    };
    this.ubicaciones.push(newUbicacion);
    return newUbicacion;
  }

  update(id: number, updateUbicacionDto: any) {
    const index = this.ubicaciones.findIndex(ubicacion => ubicacion.id === id);
    if (index !== -1) {
      this.ubicaciones[index] = { ...this.ubicaciones[index], ...updateUbicacionDto };
      return this.ubicaciones[index];
    }
    return { message: `Ubicación con ID ${id} no encontrada` };
  }

  remove(id: number) {
    const index = this.ubicaciones.findIndex(ubicacion => ubicacion.id === id);
    if (index !== -1) {
      const removed = this.ubicaciones.splice(index, 1);
      return { message: `Ubicación con ID ${id} eliminada`, ubicacion: removed[0] };
    }
    return { message: `Ubicación con ID ${id} no encontrada` };
  }
}