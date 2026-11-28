import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { DragonballService } from '../../services/dragonball.service';
import { Personaje } from '../../models/personaje';

@Component({

  selector: 'app-detalle-personaje',

  standalone: true,

  imports: [RouterLink],

  templateUrl: './detalle-personaje.component.html',

  styleUrl: './detalle-personaje.component.css'

})

export class DetallePersonajeComponent implements OnInit {

  // Almacena la información del personaje
  personaje = signal<Personaje | null>(null);

  // ID del personaje seleccionado
  idPersonaje: number = 0;

  // Control de carga y errores
  cargando = signal(false);
  mensajeError = signal('');

  constructor(

    private dragonballService: DragonballService,

    private route: ActivatedRoute

  ) {}

  // Se ejecuta al entrar al componente
  ngOnInit(): void {

    // Recuperamos el ID de la dirección URL
    this.idPersonaje = Number(
      this.route.snapshot.paramMap.get('id')
    );

    // Comprobamos que el ID sea válido
    if (
      !Number.isInteger(this.idPersonaje) ||
      this.idPersonaje <= 0
    ) {

      this.mensajeError.set(
        'El ID del personaje no es válido.'
      );

      return;

    }

    this.cargarPersonaje();

  }

  // Consultar la información del personaje
  cargarPersonaje(): void {

    this.cargando.set(true);
    this.mensajeError.set('');

    this.dragonballService
      .obtenerPersonaje(this.idPersonaje)
      .subscribe({

        next: (respuesta) => {

          this.personaje.set(respuesta);

          this.cargando.set(false);

        },

        error: (error) => {

          console.error(error);

          this.personaje.set(null);

          this.mensajeError.set(
            'No se pudo cargar la información del personaje.'
          );

          this.cargando.set(false);

        }

      });

  }

}