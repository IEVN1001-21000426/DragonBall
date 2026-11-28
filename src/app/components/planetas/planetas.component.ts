import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { DragonballService } from '../../services/dragonball.service';
import { Planeta } from '../../models/planeta';

@Component({

  selector: 'app-planetas',

  standalone: true,

  imports: [
    FormsModule,
    RouterLink
  ],

  templateUrl: './planetas.component.html',

  styleUrl: './planetas.component.css'

})

export class PlanetasComponent implements OnInit {

  // Lista de planetas
  planetas = signal<Planeta[]>([]);

  // Variables para la paginación
  paginaActual = signal(1);
  totalPaginas = signal(1);

  // Nombre del planeta que se desea buscar
  nombreBusqueda: string = '';

  // Estado seleccionado en el filtro
  estadoSeleccionado: string = 'todos';

  // Control del tipo de consulta
  modoBusqueda = signal(false);

  // Control de carga y errores
  cargando = signal(false);
  mensajeError = signal('');

  // Inyectamos el servicio
  constructor(
    private dragonballService: DragonballService
  ) {}

  // Se ejecuta al iniciar el componente
  ngOnInit(): void {

    this.cargarPlanetas();

  }

  // ==========================================
  // CARGAR PLANETAS
  // ==========================================

  cargarPlanetas(): void {

    this.cargando.set(true);
    this.mensajeError.set('');
    this.modoBusqueda.set(false);

    this.dragonballService
      .obtenerPlanetas(this.paginaActual())
      .subscribe({

        next: (respuesta) => {

          this.planetas.set(respuesta.items);

          this.totalPaginas.set(
            respuesta.meta.totalPages
          );

          this.cargando.set(false);

        },

        error: (error) => {

          console.error(error);

          this.planetas.set([]);

          this.mensajeError.set(
            'No se pudieron cargar los planetas.'
          );

          this.cargando.set(false);

        }

      });

  }

  // ==========================================
  // BUSCAR PLANETAS
  // ==========================================

  buscarPlanetas(): void {

    const nombre = this.nombreBusqueda.trim();

    // Comprobamos que exista un nombre
    if (nombre === '') {

      this.limpiarBusqueda();
      return;

    }

    // Restablecemos el filtro de estado
    this.estadoSeleccionado = 'todos';

    this.cargando.set(true);
    this.mensajeError.set('');
    this.modoBusqueda.set(true);

    this.dragonballService
      .buscarPlanetas(nombre)
      .subscribe({

        next: (respuesta) => {

          this.planetas.set(respuesta);

          this.cargando.set(false);

        },

        error: (error) => {

          console.error(error);

          this.planetas.set([]);

          this.mensajeError.set(
            'Ocurrió un error al buscar el planeta.'
          );

          this.cargando.set(false);

        }

      });

  }

  // ==========================================
  // FILTRAR PLANETAS
  // ==========================================

  filtrarPlanetas(): void {

    // Limpiamos el buscador
    this.nombreBusqueda = '';

    // Si seleccionamos todos
    if (this.estadoSeleccionado === 'todos') {

      this.limpiarBusqueda();
      return;

    }

    // Convertimos el estado seleccionado a booleano
    const destruido =
      this.estadoSeleccionado === 'destruidos';

    this.cargando.set(true);
    this.mensajeError.set('');
    this.modoBusqueda.set(true);

    this.dragonballService
      .filtrarPlanetas(destruido)
      .subscribe({

        next: (respuesta) => {

          this.planetas.set(respuesta);

          this.cargando.set(false);

        },

        error: (error) => {

          console.error(error);

          this.planetas.set([]);

          this.mensajeError.set(
            'No se pudieron filtrar los planetas.'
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

    this.estadoSeleccionado = 'todos';

    this.paginaActual.set(1);

    this.modoBusqueda.set(false);

    this.cargarPlanetas();

  }

  // ==========================================
  // PAGINACIÓN
  // ==========================================

  siguientePagina(): void {

    if (this.paginaActual() < this.totalPaginas()) {

      this.paginaActual.update(
        pagina => pagina + 1
      );

      this.cargarPlanetas();

    }

  }

  paginaAnterior(): void {

    if (this.paginaActual() > 1) {

      this.paginaActual.update(
        pagina => pagina - 1
      );

      this.cargarPlanetas();

    }

  }

}