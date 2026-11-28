import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { DragonballService } from '../../services/dragonball.service';
import { Personaje } from '../../models/personaje';

@Component({

  selector: 'app-personajes',

  standalone: true,

  imports: [
    FormsModule,
    RouterLink
  ],

  templateUrl: './personajes.component.html',

  styleUrl: './personajes.component.css'

})

export class PersonajesComponent implements OnInit {

  // Lista de personajes
  personajes = signal<Personaje[]>([]);

  // Variables para la paginación
  paginaActual = signal(1);
  totalPaginas = signal(1);

  // Variable para almacenar el nombre a buscar
  nombreBusqueda: string = '';

  // Indica si estamos realizando una búsqueda
  modoBusqueda = signal(false);

  // Variables para controlar la carga y los errores
  cargando = signal(false);
  mensajeError = signal('');

  // Inyectamos el servicio de Dragon Ball
  constructor(
    private dragonballService: DragonballService
  ) {}

  // Se ejecuta al entrar al componente
  ngOnInit(): void {

    this.cargarPersonajes();

  }

  // ==========================================
  // CARGAR PERSONAJES
  // ==========================================

  cargarPersonajes(): void {

    this.cargando.set(true);
    this.mensajeError.set('');
    this.modoBusqueda.set(false);

    this.dragonballService
      .obtenerPersonajes(this.paginaActual())
      .subscribe({

        // Si la petición es correcta
        next: (respuesta) => {

          this.personajes.set(respuesta.items);

          this.totalPaginas.set(
            respuesta.meta.totalPages
          );

          this.cargando.set(false);

        },

        // Si ocurre un error
        error: (error) => {

          console.error(error);

          this.personajes.set([]);

          this.mensajeError.set(
            'No se pudieron cargar los personajes.'
          );

          this.cargando.set(false);

        }

      });

  }

  // ==========================================
  // BUSCAR PERSONAJES
  // ==========================================

  buscarPersonajes(): void {

    const nombre = this.nombreBusqueda.trim();

    // Si no se escribió un nombre
    if (nombre === '') {

      this.limpiarBusqueda();
      return;

    }

    this.cargando.set(true);
    this.mensajeError.set('');
    this.modoBusqueda.set(true);

    this.dragonballService
      .buscarPersonajes(nombre)
      .subscribe({

        next: (respuesta) => {

          this.personajes.set(respuesta);
          this.cargando.set(false);

        },

        error: (error) => {

          console.error(error);

          this.personajes.set([]);

          this.mensajeError.set(
            'Ocurrió un error al buscar el personaje.'
          );

          this.cargando.set(false);

        }

      });

  }

  // ==========================================
  // LIMPIAR BÚSQUEDA
  // ==========================================

  limpiarBusqueda(): void {

    this.nombreBusqueda = '';

    this.paginaActual.set(1);

    this.modoBusqueda.set(false);

    this.cargarPersonajes();

  }

  // ==========================================
  // PAGINACIÓN
  // ==========================================

  siguientePagina(): void {

    if (this.paginaActual() < this.totalPaginas()) {

      this.paginaActual.update(
        pagina => pagina + 1
      );

      this.cargarPersonajes();

    }

  }

  paginaAnterior(): void {

    if (this.paginaActual() > 1) {

      this.paginaActual.update(
        pagina => pagina - 1
      );

      this.cargarPersonajes();

    }

  }

  // Reintentar la última consulta
  reintentar(): void {

    if (this.modoBusqueda()) {

      this.buscarPersonajes();

    } else {

      this.cargarPersonajes();

    }

  }

}