import { Routes } from '@angular/router';

import { InicioComponent } from './components/inicio/inicio.component';
import { PersonajesComponent } from './components/personajes/personajes.component';
import { PlanetasComponent } from './components/planetas/planetas.component';
import { TransformacionesComponent } from './components/transformaciones/transformaciones.component';
import { DetallePersonajeComponent } from './components/detalle-personaje/detalle-personaje.component';
import { DetallePlanetaComponent } from './components/detalle-planeta/detalle-planeta.component';

export const routes: Routes = [

  // Página principal
  {
    path: '',
    component: InicioComponent
  },

  // Lista de personajes
  {
    path: 'personajes',
    component: PersonajesComponent
  },

  // Detalles de un personaje
  {
    path: 'personajes/:id',
    component: DetallePersonajeComponent
  },

  // Lista de planetas
  {
    path: 'planetas',
    component: PlanetasComponent
  },

  // Detalles de un planeta
  {
    path: 'planetas/:id',
    component: DetallePlanetaComponent
  },

  // Lista de transformaciones
  {
    path: 'transformaciones',
    component: TransformacionesComponent
  },

  // Redireccionar rutas inexistentes al inicio
  {
    path: '**',
    redirectTo: ''
  }

];