import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductoService {
  private productos = [
    { 
      id: 1, 
      nombre: 'Tour Histórico Cartagena - Día Completo',
      descripcion: 'Recorrido completo por el Centro Histórico de Cartagena con guía especializado',
      categoria: 'tour',
      tipo: 'experiencia',
      ubicacionId: 1, // Cartagena
      guiaId: 1, // María Elena Castillo
      duracionHoras: 8,
      capacidadMaxima: 15,
      precio: 180000,
      moneda: 'COP',
      incluye: ['transporte', 'guia', 'entradas', 'almuerzo'],
      noIncluye: ['propinas', 'bebidas_adicionales'],
      dificultad: 'facil',
      edadMinima: 8,
      idiomas: ['español', 'inglés'],
      puntoEncuentro: 'Plaza de la Aduana, Centro Histórico',
      horarios: ['08:00', '14:00'],
      disponible: true,
      destacado: true,
      calificacion: 4.8,
      numeroReseñas: 234,
      fechaCreacion: '2024-01-15',
      imagenes: ['cartagena1.jpg', 'cartagena2.jpg', 'cartagena3.jpg']
    },
    { 
      id: 2, 
      nombre: 'Aventura en Guatapé - Piedra del Peñol',
      descripcion: 'Escalada a la famosa Piedra del Peñol y recorrido por el colorido pueblo de Guatapé',
      categoria: 'aventura',
      tipo: 'experiencia',
      ubicacionId: 3, // Guatapé
      guiaId: 2, // Carlos Andrés Morales
      duracionHoras: 10,
      capacidadMaxima: 12,
      precio: 220000,
      moneda: 'COP',
      incluye: ['transporte', 'guia', 'entrada_piedra', 'almuerzo', 'seguro'],
      noIncluye: ['actividades_acuaticas', 'cena'],
      dificultad: 'moderado',
      edadMinima: 12,
      idiomas: ['español', 'inglés'],
      puntoEncuentro: 'Terminal Norte Medellín',
      horarios: ['07:00'],
      disponible: true,
      destacado: true,
      calificacion: 4.7,
      numeroReseñas: 189,
      fechaCreacion: '2024-02-01',
      imagenes: ['guatape1.jpg', 'guatape2.jpg', 'peñol1.jpg']
    },
    { 
      id: 3, 
      nombre: 'Paquete Hotel + Tours Bogotá 3 Días',
      descripcion: 'Estadía de 3 días en Bogotá con tours incluidos a museos y Monserrate',
      categoria: 'paquete',
      tipo: 'hospedaje_tours',
      ubicacionId: 2, // Bogotá
      guiaId: 3, // Ana Lucía Hernández
      duracionHoras: 72, // 3 días
      capacidadMaxima: 4,
      precio: 850000,
      moneda: 'COP',
      incluye: ['hotel_3_noches', 'desayunos', 'tours', 'transporte_tours'],
      noIncluye: ['vuelos', 'cenas', 'actividades_adicionales'],
      dificultad: 'facil',
      edadMinima: 0,
      idiomas: ['español', 'inglés'],
      puntoEncuentro: 'Hotel Casa Dann Carlton',
      horarios: ['flexible'],
      disponible: true,
      destacado: false,
      calificacion: 4.5,
      numeroReseñas: 67,
      fechaCreacion: '2024-03-01',
      imagenes: ['bogota1.jpg', 'hotel1.jpg', 'monserrate1.jpg']
    },
    { 
      id: 4, 
      nombre: 'Expedición Ciudad Perdida 4 Días',
      descripcion: 'Trekking de 4 días a la mítica Ciudad Perdida en la Sierra Nevada',
      categoria: 'aventura',
      tipo: 'expedicion',
      ubicacionId: 4, // Sierra Nevada
      guiaId: 2, // Carlos Andrés Morales
      duracionHoras: 96, // 4 días
      capacidadMaxima: 8,
      precio: 980000,
      moneda: 'COP',
      incluye: ['guia_especializado', 'camping', 'alimentacion', 'transporte', 'entrada'],
      noIncluye: ['equipo_personal', 'seguro_medico'],
      dificultad: 'alto',
      edadMinima: 16,
      idiomas: ['español', 'inglés'],
      puntoEncuentro: 'Santa Marta - Terminal de Transporte',
      horarios: ['06:00'],
      disponible: true,
      destacado: true,
      calificacion: 4.9,
      numeroReseñas: 145,
      fechaCreacion: '2024-01-20',
      imagenes: ['ciudadperdida1.jpg', 'trekking1.jpg', 'sierra1.jpg']
    },
    { 
      id: 5, 
      nombre: 'Cena Romántica en Cartagena',
      descripcion: 'Cena romántica en restaurante gourmet con vista al mar Caribe',
      categoria: 'gastronomia',
      tipo: 'experiencia',
      ubicacionId: 1, // Cartagena
      guiaId: null,
      duracionHoras: 3,
      capacidadMaxima: 20,
      precio: 320000,
      moneda: 'COP',
      incluye: ['cena_4_tiempos', 'vino', 'música_viva', 'mesa_vista_mar'],
      noIncluye: ['transporte', 'bebidas_adicionales'],
      dificultad: 'facil',
      edadMinima: 18,
      idiomas: ['español', 'inglés'],
      puntoEncuentro: 'Restaurante La Cevichería',
      horarios: ['19:00', '20:30'],
      disponible: true,
      destacado: false,
      calificacion: 4.6,
      numeroReseñas: 98,
      fechaCreacion: '2024-02-15',
      imagenes: ['cena1.jpg', 'restaurante1.jpg', 'atardecer1.jpg']
    },
  ];

  findAll() {
    return this.productos;
  }

  findOne(id: number) {
    return this.productos.find(producto => producto.id === id) || 
           { message: `Producto con ID ${id} no encontrado` };
  }

  findByCategoria(categoria: string) {
    return this.productos.filter(producto => 
      producto.categoria.toLowerCase() === categoria.toLowerCase() && producto.disponible
    );
  }

  findByUbicacion(ubicacionId: number) {
    return this.productos.filter(producto => 
      producto.ubicacionId === ubicacionId && producto.disponible
    );
  }

  findDestacados() {
    return this.productos.filter(producto => producto.destacado && producto.disponible);
  }

  findByPrecio(min: number, max: number) {
    return this.productos.filter(producto => 
      producto.precio >= min && producto.precio <= max && producto.disponible
    );
  }

  create(createProductoDto: any) {
    const newId = Math.max(...this.productos.map(p => p.id)) + 1;
    const newProducto = { 
      id: newId, 
      disponible: true,
      destacado: false,
      calificacion: 0,
      numeroReseñas: 0,
      fechaCreacion: new Date().toISOString().split('T')[0],
      moneda: 'COP',
      ...createProductoDto 
    };
    this.productos.push(newProducto);
    return newProducto;
  }

  update(id: number, updateProductoDto: any) {
    const index = this.productos.findIndex(producto => producto.id === id);
    if (index !== -1) {
      this.productos[index] = { ...this.productos[index], ...updateProductoDto };
      return this.productos[index];
    }
    return { message: `Producto con ID ${id} no encontrado` };
  }

  remove(id: number) {
    const index = this.productos.findIndex(producto => producto.id === id);
    if (index !== -1) {
      const removed = this.productos.splice(index, 1);
      return { message: `Producto con ID ${id} eliminado`, producto: removed[0] };
    }
    return { message: `Producto con ID ${id} no encontrado` };
  }
}