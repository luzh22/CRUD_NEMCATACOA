import { Injectable } from '@nestjs/common';

@Injectable()
export class PreferenciasService {
  private preferencias = [
    { 
      id: 1, 
      usuarioId: 1,
      categoriasInteres: ['cultura', 'gastronomia', 'historia', 'arte'],
      tiposLugarPreferidos: ['hotel', 'restaurante', 'museo'],
      presupuestoMinimo: 100000,
      presupuestoMaximo: 800000,
      duracionViajePreferida: '3-5 dias',
      tipoAlojamiento: ['hotel', 'apartamento'],
      transportePreferido: ['avion', 'carro'],
      actividadesPreferidas: ['tours_guiados', 'gastronomia', 'compras'],
      épocaViajePreferida: ['diciembre', 'enero', 'junio', 'julio'],
      grupoPrefiere: 'pareja',
      nivelActividad: 'moderado',
      idiomaPrincipal: 'español',
      idiomasSecundarios: ['inglés'],
      tipoNotificaciones: 'ofertas_y_recomendaciones',
      frecuenciaEmail: 'semanal',
      recibirPromocionesWhatsApp: true,
      fechaActualizacion: '2024-08-20'
    },
    { 
      id: 2, 
      usuarioId: 2,
      categoriasInteres: ['aventura', 'naturaleza', 'deportes'],
      tiposLugarPreferidos: ['hostal', 'camping', 'ecolodge'],
      presupuestoMinimo: 200000,
      presupuestoMaximo: 600000,
      duracionViajePreferida: '5-7 dias',
      tipoAlojamiento: ['hostal', 'camping'],
      transportePreferido: ['carro', 'bus'],
      actividadesPreferidas: ['senderismo', 'aventura', 'naturaleza'],
      épocaViajePreferida: ['marzo', 'abril', 'septiembre', 'octubre'],
      grupoPrefiere: 'amigos',
      nivelActividad: 'alto',
      idiomaPrincipal: 'español',
      idiomasSecundarios: ['inglés'],
      tipoNotificaciones: 'solo_importantes',
      frecuenciaEmail: 'quincenal',
      recibirPromocionesWhatsApp: false,
      fechaActualizacion: '2024-08-15'
    },
    { 
      id: 3, 
      usuarioId: 3,
      categoriasInteres: ['playa', 'relajacion', 'spa', 'gastronomia'],
      tiposLugarPreferidos: ['resort', 'hotel', 'spa'],
      presupuestoMinimo: 500000,
      presupuestoMaximo: 1500000,
      duracionViajePreferida: '7-10 dias',
      tipoAlojamiento: ['hotel', 'resort'],
      transportePreferido: ['avion'],
      actividadesPreferidas: ['playa', 'spa', 'gastronomia', 'relajacion'],
      épocaViajePreferida: ['diciembre', 'enero', 'febrero'],
      grupoPrefiere: 'familia',
      nivelActividad: 'bajo',
      idiomaPrincipal: 'español',
      idiomasSecundarios: ['inglés', 'portugués'],
      tipoNotificaciones: 'todas',
      frecuenciaEmail: 'mensual',
      recibirPromocionesWhatsApp: true,
      fechaActualizacion: '2024-08-10'
    },
  ];

  findAll() {
    return this.preferencias;
  }

  findOne(id: number) {
    return this.preferencias.find(preferencia => preferencia.id === id) || 
           { message: `Preferencia con ID ${id} no encontrada` };
  }

  findByUsuario(usuarioId: number) {
    return this.preferencias.find(preferencia => preferencia.usuarioId === usuarioId) ||
           { message: `Preferencias para usuario ${usuarioId} no encontradas` };
  }

  findByCategoria(categoria: string) {
    return this.preferencias.filter(preferencia => 
      preferencia.categoriasInteres.some(cat => 
        cat.toLowerCase().includes(categoria.toLowerCase())
      )
    );
  }

  findByPresupuesto(min: number, max: number) {
    return this.preferencias.filter(preferencia => 
      preferencia.presupuestoMinimo <= max && preferencia.presupuestoMaximo >= min
    );
  }

  create(createPreferenciasDto: any) {
    const newId = Math.max(...this.preferencias.map(p => p.id)) + 1;
    const newPreferencias = { 
      id: newId, 
      fechaActualizacion: new Date().toISOString().split('T')[0],
      tipoNotificaciones: 'ofertas_y_recomendaciones',
      frecuenciaEmail: 'semanal',
      recibirPromocionesWhatsApp: false,
      ...createPreferenciasDto 
    };
    this.preferencias.push(newPreferencias);
    return newPreferencias;
  }

  update(id: number, updatePreferenciasDto: any) {
    const index = this.preferencias.findIndex(preferencia => preferencia.id === id);
    if (index !== -1) {
      this.preferencias[index] = { 
        ...this.preferencias[index], 
        ...updatePreferenciasDto,
        fechaActualizacion: new Date().toISOString().split('T')[0]
      };
      return this.preferencias[index];
    }
    return { message: `Preferencia con ID ${id} no encontrada` };
  }

  remove(id: number) {
    const index = this.preferencias.findIndex(preferencia => preferencia.id === id);
    if (index !== -1) {
      const removed = this.preferencias.splice(index, 1);
      return { message: `Preferencia con ID ${id} eliminada`, preferencia: removed[0] };
    }
    return { message: `Preferencia con ID ${id} no encontrada` };
  }
}
