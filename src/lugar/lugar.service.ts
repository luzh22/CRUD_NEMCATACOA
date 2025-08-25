import { Injectable } from '@nestjs/common';

@Injectable()
export class LugarService {
  private lugares = [
    { 
      id: 1, 
      nombre: 'Hotel Boutique Casa San Agustín',
      tipo: 'hotel',
      categoria: '5 estrellas',
      ubicacionId: 1,
      direccion: 'Calle de la Universidad #36-44, Centro Histórico',
      telefono: '+57 5 664 2400',
      email: 'reservas@hotelcasasanagustin.com',
      descripcion: 'Hotel boutique en mansión colonial del siglo XVII',
      capacidad: 30,
      servicios: ['wifi', 'piscina', 'restaurante', 'spa', 'aire_acondicionado'],
      calificacion: 4.8,
      activo: true,
      fechaRegistro: '2024-01-10'
    },
    { 
      id: 2, 
      nombre: 'Restaurante La Cevichería',
      tipo: 'restaurante',
      categoria: 'mariscos',
      ubicacionId: 1,
      direccion: 'Calle Stuart #7-14, Getsemaní',
      telefono: '+57 5 664 2025',
      email: 'info@lacevicheria.com',
      descripcion: 'Auténtica cocina caribeña y ceviche fresco',
      capacidad: 80,
      servicios: ['terraza', 'aire_acondicionado', 'delivery'],
      calificacion: 4.6,
      activo: true,
      fechaRegistro: '2024-01-15'
    },
    { 
      id: 3, 
      nombre: 'Hotel Casa Dann Carlton',
      tipo: 'hotel',
      categoria: '4 estrellas',
      ubicacionId: 2,
      direccion: 'Zona Rosa, Calle 93 #11-25',
      telefono: '+57 1 639 0000',
      email: 'reservas@hotelcasadann.com',
      descripcion: 'Hotel moderno en el corazón de la Zona Rosa',
      capacidad: 200,
      servicios: ['wifi', 'gimnasio', 'restaurante', 'bar', 'sala_conferencias'],
      calificacion: 4.3,
      activo: true,
      fechaRegistro: '2024-02-01'
    },
    { 
      id: 4, 
      nombre: 'Hostal Guatapé Colors',
      tipo: 'hostal',
      categoria: 'económico',
      ubicacionId: 3,
      direccion: 'Calle del Recuerdo #4-10, Guatapé',
      telefono: '+57 4 861 1045',
      email: 'hola@guatapecolors.com',
      descripcion: 'Hostal colorido con vista al embalse',
      capacidad: 40,
      servicios: ['wifi', 'cocina_compartida', 'terraza', 'tours'],
      calificacion: 4.4,
      activo: true,
      fechaRegistro: '2024-02-15'
    },
  ];

  findAll() {
    return this.lugares;
  }

  findOne(id: number) {
    return this.lugares.find(lugar => lugar.id === id) || 
           { message: `Lugar con ID ${id} no encontrado` };
  }

  findByTipo(tipo: string) {
    return this.lugares.filter(lugar => lugar.tipo.toLowerCase() === tipo.toLowerCase());
  }

  findByUbicacion(ubicacionId: number) {
    return this.lugares.filter(lugar => lugar.ubicacionId === ubicacionId);
  }

  create(createLugarDto: any) {
    const newId = Math.max(...this.lugares.map(l => l.id)) + 1;
    const newLugar = { 
      id: newId, 
      activo: true,
      fechaRegistro: new Date().toISOString().split('T')[0],
      calificacion: 0,
      ...createLugarDto 
    };
    this.lugares.push(newLugar);
    return newLugar;
  }

  update(id: number, updateLugarDto: any) {
    const index = this.lugares.findIndex(lugar => lugar.id === id);
    if (index !== -1) {
      this.lugares[index] = { ...this.lugares[index], ...updateLugarDto };
      return this.lugares[index];
    }
    return { message: `Lugar con ID ${id} no encontrado` };
  }

  remove(id: number) {
    const index = this.lugares.findIndex(lugar => lugar.id === id);
    if (index !== -1) {
      const removed = this.lugares.splice(index, 1);
      return { message: `Lugar con ID ${id} eliminado`, lugar: removed[0] };
    }
    return { message: `Lugar con ID ${id} no encontrado` };
  }
}
