import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { DragonballService } from '../../services/dragonball.service';
import { Planeta } from '../../models/planeta';

@Component({

  selector: 'app-detalle-planeta',

  standalone: true,

  imports: [RouterLink],

  templateUrl: './detalle-planeta.component.html',

  styleUrl: './detalle-planeta.component.css'

})

export class DetallePlanetaComponent implements OnInit {

  // Información del planeta seleccionado
  planeta = signal<Planeta | null>(null);

  // ID del planeta
  idPlaneta: number = 0;

  // Control de carga y errores
  cargando = signal(false);
  mensajeError = signal('');

  constructor(

    private dragonballService: DragonballService,

    private route: ActivatedRoute

  ) {}

  // Se ejecuta al entrar al componente
  ngOnInit(): void {

    // Recuperamos el ID desde la URL
    this.idPlaneta = Number(
      this.route.snapshot.paramMap.get('id')
    );

    // Comprobamos que el ID sea válido
    if (
      !Number.isInteger(this.idPlaneta) ||
      this.idPlaneta <= 0
    ) {

      this.mensajeError.set(
        'El ID del planeta no es válido.'
      );

      return;

    }

    this.cargarPlaneta();

  }

  // Obtener la información del planeta
  cargarPlaneta(): void {

    this.cargando.set(true);
    this.mensajeError.set('');

    this.dragonballService
      .obtenerPlaneta(this.idPlaneta)
      .subscribe({

        next: (respuesta) => {

          this.planeta.set(respuesta);

          this.cargando.set(false);

        },

        error: (error) => {

          console.error(error);

          this.planeta.set(null);

          this.mensajeError.set(
            'No se pudo cargar la información del planeta.'
          );

          this.cargando.set(false);

        }

      });

  }

}
