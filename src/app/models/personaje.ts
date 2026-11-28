import { Planeta } from './planeta';
import { Transformacion } from './transformacion';

// Información de los personajes
export interface Personaje {

  id: number;
  name: string;
  ki: string;
  maxKi: string;
  race: string;
  gender: string;
  description: string;
  image: string;
  affiliation: string;

  // Datos adicionales al consultar un personaje por ID
  originPlanet?: Planeta;
  transformations?: Transformacion[];

}
