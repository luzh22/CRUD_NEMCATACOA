import { Injectable } from '@nestjs/common';

@Injectable()
export class ComentarioService {
  private comentarios = [
    { 
      id: 1, 
      usuarioId: 1,
      productoId: 1, // Tour Histórico Cartagena
      guiaId: 1, // María Elena Castillo
      calificacion: 5,
      titulo: '¡Experiencia inolvidable en Cartagena!',
      contenido: 'María Elena es una guía excepcional. Conoce cada rincón de la ciudad y cuenta las historias de manera muy entretenida. El tour fue perfecto, visitamos todos los lugares importantes y aprendimos mucho sobre la historia de Cartagena. Totalmente recomendado.',
      fechaComentario: '2024-08-15',
      verificado: true,
      respuestaGuia: 'Muchas gracias Ana María por tus palabras. Fue un placer compartir contigo la historia de nuestra hermosa Cartagena. ¡Esperamos verte pronto!',
      fechaRespuesta: '2024-08-16',
      util: 12,
      reportado: false,
      imagenes: ['comentario1_1.jpg', 'comentario1_2.jpg']
    },
    { 
      id: 2, 
      usuarioId: 2,
      productoId: 2, // Aventura en Guatapé
      guiaId: 2, // Carlos Andrés Morales
      calificacion: 4,
      titulo: 'Gran aventura, pero muy cansado',
      contenido: 'El tour a Guatapé estuvo genial. Carlos es muy profesional y nos cuidó en todo momento. La subida a la Piedra del Peñol es agotadora pero la vista vale la pena. El pueblo es hermoso y colorido. Solo le quito una estrella porque el día fue muy largo y llegamos muy cansados.',
      fechaComentario: '2024-08-10',
      verificado: true,
      respuestaGuia: 'Gracias Carlos por tu comentario. Entendemos que es un día intenso, por eso siempre recomendamos ir bien descansados. ¡La aventura lo vale!',
      fechaRespuesta: '2024-08-11',
      util: 8,
      reportado: false,
      imagenes: ['comentario2_1.jpg']
    },
    { 
      id: 3, 
      usuarioId: 3,
      productoId: 4, // Expedición Ciudad Perdida
      guiaId: 2, // Carlos Andrés Morales
      calificacion: 5,
      titulo: 'La mejor aventura de mi vida',
      contenido: 'Increíble experiencia. 4 días de caminata intensa pero Carlos y su equipo nos apoyaron en todo momento. Ver la Ciudad Perdida es algo mágico, conectarte con la naturaleza y la historia indígena. El camping estuvo cómodo y la comida deliciosa. 100% recomendado para aventureros.',
      fechaComentario: '2024-07-25',
      verificado: true,
      respuestaGuia: 'Laura, fue un honor acompañarte en esta aventura. Tu espíritu aventurero hizo que el grupo completo disfrutara aún más la experiencia.',
      fechaRespuesta: '2024-07-26',
      util: 15,
      reportado: false,
      imagenes: ['comentario3_1.jpg', 'comentario3_2.jpg', 'comentario3_3.jpg']
    },
    { 
      id: 4, 
      usuarioId: 1,
      productoId: 5, // Cena Romántica
      guiaId: null,
      calificacion: 4,
      titulo: 'Cena romántica con vista espectacular',
      contenido: 'Celebramos nuestro aniversario en este restaurante. La vista al mar es preciosa, especialmente al atardecer. La comida estaba deliciosa, especialmente el ceviche. El servicio fue atento sin ser invasivo. El único detalle es que la música estaba un poco alta, pero el ambiente general fue perfecto.',
      fechaComentario: '2024-08-05',
      verificado: true,
      respuestaGuia: null,
      fechaRespuesta: null,
      util: 6,
      reportado: false,
      imagenes: ['comentario4_1.jpg']
    },
    { 
      id: 5, 
      usuarioId: 2,
      productoId: 3, // Paquete Hotel + Tours Bogotá
      guiaId: 3, // Ana Lucía Hernández
      calificacion: 4,
      titulo: 'Buen paquete para conocer Bogotá',
      contenido: 'El hotel estuvo muy bien ubicado y cómodo. Ana Lucía nos llevó a los mejores museos y nos contó historias fascinantes sobre Bogotá. Subir a Monserrate fue increíble. Los desayunos del hotel estaban buenos. Solo sugiero que incluyan más tiempo libre para explorar por cuenta propia.',
      fechaComentario: '2024-07-30',
      verificado: true,
      respuestaGuia: 'Gracias por tu comentario Carlos. Tomamos nota de tu sugerencia sobre el tiempo libre. Esperamos que hayas disfrutado conociendo nuestra capital.',
      fechaRespuesta: '2024-07-31',
      util: 4,
      reportado: false,
      imagenes: []
    },
  ];

  findAll() {
    return this.comentarios;
  }

  findOne(id: number) {
    return this.comentarios.find(comentario => comentario.id === id) || 
           { message: `Comentario con ID ${id} no encontrado` };
  }

  findByProducto(productoId: number) {
    return this.comentarios.filter(comentario => 
      comentario.productoId === productoId && comentario.verificado
    ).sort((a, b) => new Date(b.fechaComentario).getTime() - new Date(a.fechaComentario).getTime());
  }

  findByGuia(guiaId: number) {
    return this.comentarios.filter(comentario => 
      comentario.guiaId === guiaId && comentario.verificado
    ).sort((a, b) => new Date(b.fechaComentario).getTime() - new Date(a.fechaComentario).getTime());
  }

  findByUsuario(usuarioId: number) {
    return this.comentarios.filter(comentario => comentario.usuarioId === usuarioId)
      .sort((a, b) => new Date(b.fechaComentario).getTime() - new Date(a.fechaComentario).getTime());
  }

  findByCalificacion(calificacion: number) {
    return this.comentarios.filter(comentario => 
      comentario.calificacion === calificacion && comentario.verificado
    );
  }

  getPromedioCalificacion(productoId: number) {
    const comentariosProducto = this.comentarios.filter(c => 
      c.productoId === productoId && c.verificado
    );
    if (comentariosProducto.length === 0) return 0;
    
    const suma = comentariosProducto.reduce((acc, c) => acc + c.calificacion, 0);
    return Number((suma / comentariosProducto.length).toFixed(1));
  }

  create(createComentarioDto: any) {
    const newId = Math.max(...this.comentarios.map(c => c.id)) + 1;
    const newComentario = { 
      id: newId, 
      fechaComentario: new Date().toISOString().split('T')[0],
      verificado: false,
      respuestaGuia: null,
      fechaRespuesta: null,
      util: 0,
      reportado: false,
      imagenes: [],
      ...createComentarioDto 
    };
    this.comentarios.push(newComentario);
    return newComentario;
  }

  update(id: number, updateComentarioDto: any) {
    const index = this.comentarios.findIndex(comentario => comentario.id === id);
    if (index !== -1) {
      this.comentarios[index] = { ...this.comentarios[index], ...updateComentarioDto };
      return this.comentarios[index];
    }
    return { message: `Comentario con ID ${id} no encontrado` };
  }

  remove(id: number) {
    const index = this.comentarios.findIndex(comentario => comentario.id === id);
    if (index !== -1) {
      const removed = this.comentarios.splice(index, 1);
      return { message: `Comentario con ID ${id} eliminado`, comentario: removed[0] };
    }
    return { message: `Comentario con ID ${id} no encontrado` };
  }
}