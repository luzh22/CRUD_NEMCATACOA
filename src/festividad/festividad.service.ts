import { Injectable } from '@nestjs/common';

@Injectable()
export class FestividadService {
  private festividades = [
    { 
      id: 1, 
      nombre: 'Festival Internacional de Música de Cartagena',
      descripcion: 'Encuentro musical que reúne artistas nacionales e internacionales',
      ubicacionId: 1, // Cartagena
      fechaInicio: '2024-01-10',
      fechaFin: '2024-01-14',
      categoria: 'musica',
      tipo: 'internacional',
      entrada: 'paga',
      precioGeneral: 150000,
      precioVIP: 300000,
      capacidadMaxima: 5000,
      organizador: 'Fundación Festival de Música de Cartagena',
      sitioWeb: 'https://festivaldemusica.com',
      activa: true,
      destacada: true,
      tags: ['musica', 'internacional', 'clasica', 'cartagena']
    },
    { 
      id: 2, 
      nombre: 'Feria de las Flores - Medellín',
      descripcion: 'La tradicional celebración paisa con desfiles de silleteros',
      ubicacionId: 2, // Para este ejemplo usaremos Bogotá como base
      fechaInicio: '2024-08-02',
      fechaFin: '2024-08-11',
      categoria: 'tradicional',
      tipo: 'nacional',
      entrada: 'mixta',
      precioGeneral: 0, // Eventos gratuitos y pagos
      precioVIP: 200000,
      capacidadMaxima: 100000,
      organizador: 'Alcaldía de Medellín',
      sitioWeb: 'https://feriaflores.medellin.gov.co',
      activa: true,
      destacada: true,
      tags: ['flores', 'tradicion', 'paisa', 'silleteros']
    },
    { 
      id: 3, 
      nombre: 'Festival de Teatro Iberoamericano',
      descripcion: 'Uno de los festivales de teatro más importantes del mundo',
      ubicacionId: 2, // Bogotá
      fechaInicio: '2024-03-17',
      fechaFin: '2024-04-02',
      categoria: 'teatro',
      tipo: 'internacional',
      entrada: 'paga',
      precioGeneral: 80000,
      precioVIP: 150000,
      capacidadMaxima: 15000,
      organizador: 'Corporación Festival Internacional de Teatro',
      sitioWeb: 'https://festivaldeteatro.com.co',
      activa: true,
      destacada: false,
      tags: ['teatro', 'internacional', 'cultura', 'bogota']
    },
    { 
      id: 4, 
      nombre: 'Festival de Luces - Villa de Leyva',
      descripcion: 'Espectáculo de luces en el pueblo colonial más hermoso de Colombia',
      ubicacionId: 2, // Base Bogotá
      fechaInicio: '2024-12-07',
      fechaFin: '2024-12-08',
      categoria: 'luces',
      tipo: 'regional',
      entrada: 'gratuita',
      precioGeneral: 0,
      precioVIP: 0,
      capacidadMaxima: 8000,
      organizador: 'Alcaldía de Villa de Leyva',
      sitioWeb: 'https://villadeleyva.gov.co',
      activa: true,
      destacada: true,
      tags: ['luces', 'colonial', 'navidad', 'villa_de_leyva']
    },
  ];

  findAll() {
    return this.festividades;
  }

  findOne(id: number) {
    return this.festividades.find(festividad => festividad.id === id) || 
           { message: `Festividad con ID ${id} no encontrada` };
  }

  findByUbicacion(ubicacionId: number) {
    return this.festividades.filter(festividad => 
      festividad.ubicacionId === ubicacionId && festividad.activa
    );
  }

  findByCategoria(categoria: string) {
    return this.festividades.filter(festividad => 
      festividad.categoria.toLowerCase() === categoria.toLowerCase() && festividad.activa
    );
  }

  findDestacadas() {
    return this.festividades.filter(festividad => 
      festividad.destacada && festividad.activa
    );
  }

  findGratuitas() {
    return this.festividades.filter(festividad => 
      (festividad.entrada === 'gratuita' || festividad.precioGeneral === 0) && festividad.activa
    );
  }

  create(createFestividadDto: any) {
    const newId = Math.max(...this.festividades.map(f => f.id)) + 1;
    const newFestividad = { 
      id: newId, 
      activa: true,
      destacada: false,
      capacidadMaxima: 1000,
      ...createFestividadDto 
    };
    this.festividades.push(newFestividad);
    return newFestividad;
  }

  update(id: number, updateFestividadDto: any) {
    const index = this.festividades.findIndex(festividad => festividad.id === id);
    if (index !== -1) {
      this.festividades[index] = { ...this.festividades[index], ...updateFestividadDto };
      return this.festividades[index];
    }
    return { message: `Festividad con ID ${id} no encontrada` };
  }

  remove(id: number) {
    const index = this.festividades.findIndex(festividad => festividad.id === id);
    if (index !== -1) {
      const removed = this.festividades.splice(index, 1);
      return { message: `Festividad con ID ${id} eliminada`, festividad: removed[0] };
    }
    return { message: `Festividad con ID ${id} no encontrada` };
  }
}
