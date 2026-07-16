export interface Evento {
  id: string;
  title: string;
  descripcion?: string;
  fechaInicio?: string;
  fechaFin?: string;
  municipio?: string;
  categorias: string[];
  direccion?: string;
  latitud?: number;
  longitud?: number;
  imagenUrl?: string;
  precio?: string;
  enlace?: string;
  accesible?: boolean;
  organizador?: string;
  etiquetas: string[];
}

export interface Playa {
  id: string;
  title: string;
  descripcion?: string;
  municipio?: string;
  estadoMar?: string;
  bandera?: 'verde' | 'amarilla' | 'roja' | string;
  ocupacion?: string;
  longitudMetros?: number;
  accesible?: boolean;
  servicios: string[];
  latitud?: number;
  longitud?: number;
  imagenUrl?: string;
  etiquetas: string[];
}

export interface Ruta {
  id: string;
  title: string;
  descripcion?: string;
  tipo?: string;
  municipios: string[];
  distanciaKm?: number;
  duracionMin?: number;
  dificultad?: string;
  trackUrl?: string;
  latInicio?: number;
  lngInicio?: number;
  latFin?: number;
  lngFin?: number;
  imagenUrl?: string;
  etiquetas: string[];
}
