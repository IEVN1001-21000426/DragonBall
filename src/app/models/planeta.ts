import { Personaje } from './personaje';

// Información de los planetas
export interface Planeta {

  id: number;
  name: string;
  isDestroyed: boolean;
  description: string;
  image: string;

  // Personajes asociados al planeta
  characters?: Personaje[];

}
