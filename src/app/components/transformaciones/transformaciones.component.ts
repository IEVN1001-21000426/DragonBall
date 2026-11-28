import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { DragonballService } from '../../services/dragonball.service';
import { Transformacion } from '../../models/transformacion';

@Component({

  selector: 'app-transformaciones',

  standalone: true,

  imports: [FormsModule],

  templateUrl: './transformaciones.component.html',

  styleUrl: './transformaciones.component.css'

})

export class TransformacionesComponent implements OnInit {

  // Lista original de transformaciones
  transformaciones = signal<Transformacion[]>([]);

  // Lista de transformaciones que mostraremos
  transformacionesFiltradas = signal<Transformacion[]>([]);

  // Nombre que escribimos en el buscador
  nombreBusqueda: string = '';

  // Control de carga y errores
  cargando = signal(false);
  mensajeError = signal('');

  // Inyectamos nuestro servicio
  constructor(
    private dragonballService: DragonballService
  ) {}

  // Se ejecuta al entrar al componente
  ngOnInit(): void {

    this.cargarTransformaciones();

  }

  // ==========================================
  // CARGAR TRANSFORMACIONES
  // ==========================================

  cargarTransformaciones(): void {

    this.cargando.set(true);

    this.mensajeError.set('');

    this.dragonballService
      .obtenerTransformaciones()
      .subscribe({

        // Si la petición es correcta
        next: (respuesta) => {

          // Guardamos la lista original
          this.transformaciones.set(respuesta);

          // Aplicamos el filtro actual
          this.buscarTransformaciones();

          this.cargando.set(false);

        },

        // Si ocurre un error
        error: (error) => {

          console.error(error);

          this.transformaciones.set([]);

          this.transformacionesFiltradas.set([]);

          this.mensajeError.set(
            'No se pudieron cargar las transformaciones.'
          );

          this.cargando.set(false);

        }

      });

  }

  // ==========================================
  // BUSCAR TRANSFORMACIONES
  // ==========================================

  buscarTransformaciones(): void {

    // Convertimos el texto a minúsculas
    const nombre = this.nombreBusqueda
      .trim()
      .toLowerCase();

    // Filtramos las transformaciones por nombre
    const resultados = this.transformaciones()
      .filter(transformacion =>
        transformacion.name
          .toLowerCase()
          .includes(nombre)
      );

    // Guardamos los resultados encontrados
    this.transformacionesFiltradas.set(resultados);

  }

  // ==========================================
  // LIMPIAR BÚSQUEDA
  // ==========================================

  limpiarBusqueda(): void {

    // Limpiamos el campo de búsqueda
    this.nombreBusqueda = '';

    // Recuperamos todas las transformaciones
    this.transformacionesFiltradas.set(
      this.transformaciones()
    );

  }

}