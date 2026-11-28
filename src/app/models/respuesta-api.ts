// Modelo genérico para las respuestas de la API
export interface RespuestaApi<T> {

  // Lista de elementos recibidos
  items: T[];

  // Información de la paginación
  meta: {

    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;

  };

  // Enlaces para navegar entre páginas
  links: {

    first: string;
    previous: string;
    next: string;
    last: string;

  };

}
