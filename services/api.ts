import { fetchCollection, fetchSingle, refLabel, refLabels, refFileUrl, JsonApiResource } from './jsonapi';
import type { Evento, Playa, Ruta } from '../types/content';

function stripHtml(value?: string): string | undefined {
  if (!value) return undefined;
  return value.replace(/<[^>]*>/g, '').trim();
}

function toNumber(value?: string | number): number | undefined {
  if (value === undefined || value === null || value === '') return undefined;
  const n = typeof value === 'number' ? value : parseFloat(value);
  return Number.isNaN(n) ? undefined : n;
}

// ─── Evento ───────────────────────────────────────────────────────────────────

const EVENTO_INCLUDE = 'field_evento_municipio,field_evento_categoria,field_evento_imagen,field_evento_etiquetas';

function mapEvento({ resource, included }: { resource: JsonApiResource; included: Map<string, JsonApiResource> }): Evento {
  const a = resource.attributes;
  return {
    id: resource.id,
    title: a.title,
    descripcion: stripHtml(a.field_evento_descripcion?.value),
    fechaInicio: a.field_evento_fecha_inicio,
    fechaFin: a.field_evento_fecha_fin,
    municipio: refLabel(resource, 'field_evento_municipio', included),
    categorias: refLabels(resource, 'field_evento_categoria', included),
    direccion: a.field_evento_direccion,
    latitud: toNumber(a.field_evento_latitud),
    longitud: toNumber(a.field_evento_longitud),
    imagenUrl: refFileUrl(resource, 'field_evento_imagen', included),
    precio: a.field_evento_precio,
    enlace: a.field_evento_enlace?.uri,
    accesible: a.field_evento_accesible,
    organizador: a.field_evento_organizador,
    etiquetas: refLabels(resource, 'field_evento_etiquetas', included),
  };
}

export async function fetchEventos(): Promise<Evento[]> {
  const items = await fetchCollection(`/jsonapi/node/evento?include=${EVENTO_INCLUDE}&sort=field_evento_fecha_inicio`);
  return items.map(mapEvento);
}

export async function fetchEvento(id: string): Promise<Evento> {
  const item = await fetchSingle(`/jsonapi/node/evento/${id}?include=${EVENTO_INCLUDE}`);
  return mapEvento(item);
}

// ─── Playa ────────────────────────────────────────────────────────────────────

const PLAYA_INCLUDE = 'field_playa_municipio,field_playa_servicios,field_playa_imagen,field_playa_etiquetas';

function mapPlaya({ resource, included }: { resource: JsonApiResource; included: Map<string, JsonApiResource> }): Playa {
  const a = resource.attributes;
  return {
    id: resource.id,
    title: a.title,
    descripcion: stripHtml(a.field_playa_descripcion?.value),
    municipio: refLabel(resource, 'field_playa_municipio', included),
    estadoMar: a.field_playa_estado_mar,
    bandera: a.field_playa_bandera,
    ocupacion: a.field_playa_ocupacion,
    longitudMetros: toNumber(a.field_playa_longitud_m),
    accesible: a.field_playa_accesible,
    servicios: refLabels(resource, 'field_playa_servicios', included),
    latitud: toNumber(a.field_playa_latitud),
    longitud: toNumber(a.field_playa_longitud),
    imagenUrl: refFileUrl(resource, 'field_playa_imagen', included),
    etiquetas: refLabels(resource, 'field_playa_etiquetas', included),
  };
}

export async function fetchPlayas(): Promise<Playa[]> {
  const items = await fetchCollection(`/jsonapi/node/playa?include=${PLAYA_INCLUDE}&sort=title`);
  return items.map(mapPlaya);
}

export async function fetchPlaya(id: string): Promise<Playa> {
  const item = await fetchSingle(`/jsonapi/node/playa/${id}?include=${PLAYA_INCLUDE}`);
  return mapPlaya(item);
}

// ─── Ruta ─────────────────────────────────────────────────────────────────────

const RUTA_INCLUDE = 'field_ruta_municipios,field_ruta_imagen,field_ruta_track,field_ruta_etiquetas';

function mapRuta({ resource, included }: { resource: JsonApiResource; included: Map<string, JsonApiResource> }): Ruta {
  const a = resource.attributes;
  return {
    id: resource.id,
    title: a.title,
    descripcion: stripHtml(a.field_ruta_descripcion?.value),
    tipo: a.field_ruta_tipo,
    municipios: refLabels(resource, 'field_ruta_municipios', included),
    distanciaKm: toNumber(a.field_ruta_distancia_km),
    duracionMin: toNumber(a.field_ruta_duracion_min),
    dificultad: a.field_ruta_dificultad,
    trackUrl: refFileUrl(resource, 'field_ruta_track', included),
    latInicio: toNumber(a.field_ruta_lat_inicio),
    lngInicio: toNumber(a.field_ruta_lng_inicio),
    latFin: toNumber(a.field_ruta_lat_fin),
    lngFin: toNumber(a.field_ruta_lng_fin),
    imagenUrl: refFileUrl(resource, 'field_ruta_imagen', included),
    etiquetas: refLabels(resource, 'field_ruta_etiquetas', included),
  };
}

export async function fetchRutas(): Promise<Ruta[]> {
  const items = await fetchCollection(`/jsonapi/node/ruta?include=${RUTA_INCLUDE}&sort=title`);
  return items.map(mapRuta);
}

export async function fetchRuta(id: string): Promise<Ruta> {
  const item = await fetchSingle(`/jsonapi/node/ruta/${id}?include=${RUTA_INCLUDE}`);
  return mapRuta(item);
}
