import { Injectable } from '@nestjs/common';

@Injectable()
export class UsuarioService {
  private usuarios = [
    { 
      id: 1, 
      nombre: 'Ana María Rodríguez', 
      email: 'ana.rodriguez@email.com', 
      edad: 28,
      ciudad: 'Bogotá',
      pais: 'Colombia',
      fechaRegistro: '2024-01-15',
      activo: true,
      tipoDocumento: 'CC',
      numeroDocumento: '1234567890'
    },
    { 
      id: 2, 
      nombre: 'Carlos Alberto García', 
      email: 'carlos.garcia@email.com', 
      edad: 35,
      ciudad: 'Medellín',
      pais: 'Colombia',
      fechaRegistro: '2024-02-20',
      activo: true,
      tipoDocumento: 'CC',
      numeroDocumento: '9876543210'
    },
    { 
      id: 3, 
      nombre: 'Laura Sofía Hernández', 
      email: 'laura.hernandez@email.com', 
      edad: 31,
      ciudad: 'Cartagena',
      pais: 'Colombia',
      fechaRegistro: '2024-03-10',
      activo: true,
      tipoDocumento: 'CC',
      numeroDocumento: '5555666677'
    },
  ];

  findAll() {
    return this.usuarios;
  }

  findOne(id: number) {
    return this.usuarios.find(usuario => usuario.id === id) || 
           { message: `Usuario con ID ${id} no encontrado` };
  }

  create(createUsuarioDto: any) {
    const newId = Math.max(...this.usuarios.map(u => u.id)) + 1;
    const newUsuario = { 
      id: newId, 
      fechaRegistro: new Date().toISOString().split('T')[0],
      activo: true,
      ...createUsuarioDto 
    };
    this.usuarios.push(newUsuario);
    return newUsuario;
  }

  update(id: number, updateUsuarioDto: any) {
    const index = this.usuarios.findIndex(usuario => usuario.id === id);
    if (index !== -1) {
      this.usuarios[index] = { ...this.usuarios[index], ...updateUsuarioDto };
      return this.usuarios[index];
    }
    return { message: `Usuario con ID ${id} no encontrado` };
  }

  remove(id: number) {
    const index = this.usuarios.findIndex(usuario => usuario.id === id);
    if (index !== -1) {
      const removed = this.usuarios.splice(index, 1);
      return { message: `Usuario con ID ${id} eliminado`, usuario: removed[0] };
    }
    return { message: `Usuario con ID ${id} no encontrado` };
  }
}