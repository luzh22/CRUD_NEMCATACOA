import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuarioModule } from './usuario/usuario.module';
import { TelefonoModule } from './telefono/telefono.module';
import { PreferenciasModule } from './preferencias/preferencias.module';
import { ComentarioModule } from './comentario/comentario.module';
import { ReservaModule } from './reserva/reserva.module';
import { CarritoCompraModule } from './carrito_compra/carrito_compra.module';
import { ProductoModule } from './producto/producto.module';
import { FestividadModule } from './festividad/festividad.module';
import { LugarModule } from './lugar/lugar.module';
import { UbicacionModule } from './ubicacion/ubicacion.module';
import { GuiaModule } from './guia/guia.module';
import { IdiomaGuiaModule } from './idioma_guia/idioma_guia.module';
import { CalificacionGuiaModule } from './calificacion_guia/calificacion_guia.module';
import { OrdenCompraModule } from './orden_compra/orden_compra.module';
import { DetallePagoModule } from './detalle_pago/detalle_pago.module';

@Module({
  imports: [UsuarioModule, TelefonoModule, PreferenciasModule, ComentarioModule, ReservaModule, CarritoCompraModule, ProductoModule, FestividadModule, LugarModule, UbicacionModule, GuiaModule, IdiomaGuiaModule, CalificacionGuiaModule, OrdenCompraModule, DetallePagoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
