import { Injectable } from '@nestjs/common';

@Injectable()
export class GuiaService {
  private guias = [
    { 
      id: 1, 
      nombre: 'María Elena Castillo',
      apellidos: 'Rodríguez Vera',
      email: 'maria.castillo@guiaturismo.com',
      telefono: '+57 300 456 7890',
      cedula: '1234567890',
      fechaNacimiento: '1985-03-15',
      genero: 'femenino',
      nacionalidad: 'colombiana',
      experienciaAnios: 8,
      especialidades: ['historia', 'gastronomia', 'cultura'],
      ubicacionesCobertura: [1, 2], // Cartagena, Bogotá
      certificaciones: ['SENA Turismo', 'Guía Oficial Cartagena'],
      idiomas: ['español', 'inglés', 'francés'],
      calificacionPromedio: 4.9,
      numeroReseñas: 156,
      activo: true,
      verificado: true,
      fechaRegistro: '2023-01-15',
      tarifaPorHora: 45000,
      disponible: true
    },
    { 
      id: 2, 
      nombre: 'Carlos Andrés Morales',
      apellidos: 'Jiménez López',
      email: 'carlos.morales@aventurasnatura.com',
      telefono: '+57 310 123 4567',
      cedula: '9876543210',
      fechaNacimiento: '1990-07-22',
      genero: 'masculino',
      nacionalidad: 'colombiana',
      experienciaAnios: 5,
      especialidades: ['aventura', 'naturaleza', 'senderismo'],
      ubicacionesCobertura: [3, 4], // Guatapé, Ciudad Perdida
      certificaciones: ['Guía de Montaña ACDAMM', 'Primeros Auxilios'],
      idiomas: ['español', 'inglés'],
      calificacionPromedio: 4.7,
      numeroReseñas: 89,
      activo: true,
      verificado: true,
      fechaRegistro: '2023-06-10',
      tarifaPorHora: 40000,
      disponible: true
    },
    { 
      id: 3, 
      nombre: 'Ana Lucía Hernández',
      apellidos: 'García Pérez',
      email: 'analucia.hernandez@bogotaturismo.com',
      telefono: '+57 315 987 6543',
      cedula: '5555777888',
      fechaNacimiento: '1988-11-08',
      genero: 'femenino',
      nacionalidad: 'colombiana',
      experienciaAnios: 6,
      especialidades: ['arte', 'museos', 'arquitectura'],
      ubicacionesCobertura: [2], // Bogotá
      certificaciones: ['Licenciatura en Historia del Arte', 'Guía Oficial Bogotá'],
      idiomas: ['español', 'inglés', 'alemán'],
      calificacionPromedio: 4.8,
      numeroReseñas: 124,
      activo: true,
      verificado: true,
      fechaRegistro: '2023-03-20',
      tarifaPorHora: 50000,
      disponible: false
    },
  ];

  findAll() {
    return this.guias;
  }

  findOne(id: number) {
    return this.guias.find(guia => guia.id === id) || 
           { message: `Guía con ID ${id} no encontrado` };
  }

  findByUbicacion(ubicacionId: number) {
    return this.guias.filter(guia => 
      guia.ubicacionesCobertura.includes(ubicacionId) && guia.activo
    );
  }

  findByEspecialidad(especialidad: string) {
    return this.guias.filter(guia => 
      guia.especialidades.some(esp => 
        esp.toLowerCase().includes(especialidad.toLowerCase())
      ) && guia.activo
    );
  }

  findDisponibles() {
    return this.guias.filter(guia => guia.disponible && guia.activo);
  }

  create(createGuiaDto: any) {
    const newId = Math.max(...this.guias.map(g => g.id)) + 1;
    const newGuia = { 
      id: newId, 
      activo: true,
      verificado: false,
      disponible: true,
      calificacionPromedio: 0,
      numeroReseñas: 0,
      fechaRegistro: new Date().toISOString().split('T')[0],
      ...createGuiaDto 
    };
    this.guias.push(newGuia);
    return newGuia;
  }

  update(id: number, updateGuiaDto: any) {
    const index = this.guias.findIndex(guia => guia.id === id);
    if (index !== -1) {
      this.guias[index] = { ...this.guias[index], ...updateGuiaDto };
      return this.guias[index];
    }
    return { message: `Guía con ID ${id} no encontrado` };
  }

  remove(id: number) {
    const index = this.guias.findIndex(guia => guia.id === id);
    if (index !== -1) {
      const removed = this.guias.splice(index, 1);
      return { message: `Guía con ID ${id} eliminado`, guia: removed[0] };
    }
    return { message: `Guía con ID ${id} no encontrado` };
  }
}