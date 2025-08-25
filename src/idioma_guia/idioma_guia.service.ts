import { Injectable } from '@nestjs/common';

@Injectable()
export class IdiomaGuiaService {
  private idiomas = [
    { id: 1, guiaId: 1, idioma: 'Español', nivel: 'Nativo' },
    { id: 2, guiaId: 1, idioma: 'Inglés', nivel: 'Intermedio' },
  ];

  findAll() {
    return this.idiomas;
  }

  findOne(id: number) {
    return this.idiomas.find(i => i.id === id) || { message: `IdiomaGuía ${id} no encontrado` };
  }

  create(createIdiomaDto: any) {
    const newId = Math.max(...this.idiomas.map(i => i.id)) + 1;
    const newIdioma = { id: newId, ...createIdiomaDto };
    this.idiomas.push(newIdioma);
    return newIdioma;
  }

  update(id: number, updateIdiomaDto: any) {
    const index = this.idiomas.findIndex(i => i.id === id);
    if (index !== -1) {
      this.idiomas[index] = { ...this.idiomas[index], ...updateIdiomaDto };
      return this.idiomas[index];
    }
    return { message: `IdiomaGuía ${id} no encontrado` };
  }

  remove(id: number) {
    const index = this.idiomas.findIndex(i => i.id === id);
    if (index !== -1) {
      const removed = this.idiomas.splice(index, 1);
      return { message: `IdiomaGuía ${id} eliminado`, idioma: removed[0] };
    }
    return { message: `IdiomaGuía ${id} no encontrado` };
  }
}

