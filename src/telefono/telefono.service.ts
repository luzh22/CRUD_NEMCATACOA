import { Injectable } from '@nestjs/common';

@Injectable()
export class TelefonoService {
  private telefonos = [
    { 
      id: 1, 
      numero: '+57 300 123 4567', 
      tipo: 'móvil',
      usuarioId: 1,
      principal: true,
      verificado: true,
      fechaRegistro: '2024-01-15'
    },
    { 
      id: 2, 
      numero: '+57 1 234 5678', 
      tipo: 'fijo',
      usuarioId: 1,
      principal: false,
      verificado: true,
      fechaRegistro: '2024-01-16'
    },
    { 
      id: 3, 
      numero: '+57 310 987 6543', 
      tipo: 'móvil',
      usuarioId: 2,
      principal: true,
      verificado: true,
      fechaRegistro: '2024-02-20'
    },
    { 
      id: 4, 
      numero: '+57 315 555 7777', 
      tipo: 'móvil',
      usuarioId: 3,
      principal: true,
      verificado: false,
      fechaRegistro: '2024-03-10'
    },
  ];

  findAll() {
    return this.telefonos;
  }

  findOne(id: number) {
    return this.telefonos.find(telefono => telefono.id === id) || 
           { message: `Teléfono con ID ${id} no encontrado` };
  }

  findByUsuario(usuarioId: number) {
    return this.telefonos.filter(telefono => telefono.usuarioId === usuarioId);
  }

  create(createTelefonoDto: any) {
    const newId = Math.max(...this.telefonos.map(t => t.id)) + 1;
    const newTelefono = { 
      id: newId, 
      verificado: false,
      fechaRegistro: new Date().toISOString().split('T')[0],
      ...createTelefonoDto 
    };
    this.telefonos.push(newTelefono);
    return newTelefono;
  }

  update(id: number, updateTelefonoDto: any) {
    const index = this.telefonos.findIndex(telefono => telefono.id === id);
    if (index !== -1) {
      this.telefonos[index] = { ...this.telefonos[index], ...updateTelefonoDto };
      return this.telefonos[index];
    }
    return { message: `Teléfono con ID ${id} no encontrado` };
  }

  remove(id: number) {
    const index = this.telefonos.findIndex(telefono => telefono.id === id);
    if (index !== -1) {
      const removed = this.telefonos.splice(index, 1);
      return { message: `Teléfono con ID ${id} eliminado`, telefono: removed[0] };
    }
    return { message: `Teléfono con ID ${id} no encontrado` };
  }
}