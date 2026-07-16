import axios from 'axios';
import { API_URL } from '../constants/config';

// Cliente + utilidades minimas para consumir JSON:API de Drupal (TASK-002).
// A diferencia de la referencia de Orce (REST de Strapi), aqui los datos vienen
// normalizados: hay que resolver "relationships" contra el bloque "included".

export interface JsonApiRef {
  type: string;
  id: string;
}

export interface JsonApiResource {
  type: string;
  id: string;
  attributes: Record<string, any>;
  relationships?: Record<string, { data: JsonApiRef | JsonApiRef[] | null }>;
}

interface JsonApiDocument {
  data: JsonApiResource[] | JsonApiResource;
  included?: JsonApiResource[];
}

export const client = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: { Accept: 'application/vnd.api+json' },
});

function absoluteUrl(url?: string): string | undefined {
  if (!url) return undefined;
  return url.startsWith('http') ? url : `${API_URL}${url}`;
}

function buildIncludedMap(included: JsonApiResource[] = []): Map<string, JsonApiResource> {
  const map = new Map<string, JsonApiResource>();
  for (const res of included) map.set(`${res.type}:${res.id}`, res);
  return map;
}

function resolveOne(ref: JsonApiRef | null | undefined, map: Map<string, JsonApiResource>) {
  if (!ref) return undefined;
  return map.get(`${ref.type}:${ref.id}`);
}

function resolveMany(refs: JsonApiRef[] | null | undefined, map: Map<string, JsonApiResource>) {
  return (refs ?? []).map((r) => resolveOne(r, map)).filter(Boolean) as JsonApiResource[];
}

export interface Denormalized {
  resource: JsonApiResource;
  included: Map<string, JsonApiResource>;
}

export async function fetchCollection(path: string): Promise<Denormalized[]> {
  const { data } = await client.get<JsonApiDocument>(path);
  const resources = Array.isArray(data.data) ? data.data : [data.data];
  const included = buildIncludedMap(data.included);
  return resources.map((resource) => ({ resource, included }));
}

export async function fetchSingle(path: string): Promise<Denormalized> {
  const { data } = await client.get<JsonApiDocument>(path);
  const resource = Array.isArray(data.data) ? data.data[0] : data.data;
  return { resource, included: buildIncludedMap(data.included) };
}

/** Etiqueta de una relacion a un unico termino de taxonomia (ej: municipio). */
export function refLabel(resource: JsonApiResource, field: string, included: Map<string, JsonApiResource>): string | undefined {
  const ref = resource.relationships?.[field]?.data as JsonApiRef | null | undefined;
  return resolveOne(ref, included)?.attributes?.name;
}

/** Etiquetas de una relacion multiple a terminos de taxonomia (ej: categorias, servicios, etiquetas). */
export function refLabels(resource: JsonApiResource, field: string, included: Map<string, JsonApiResource>): string[] {
  const refs = resource.relationships?.[field]?.data as JsonApiRef[] | null | undefined;
  return resolveMany(refs, included).map((t) => t.attributes?.name).filter(Boolean);
}

/** URL absoluta de un fichero/imagen referenciado (campo tipo image/file). */
export function refFileUrl(resource: JsonApiResource, field: string, included: Map<string, JsonApiResource>): string | undefined {
  const ref = resource.relationships?.[field]?.data as JsonApiRef | null | undefined;
  const file = resolveOne(ref, included);
  return absoluteUrl(file?.attributes?.uri?.url);
}
