import { getCollection } from 'astro:content';

export interface Profesional {
  slug: string;
  name: string;
  role: string;
  banner: string;
  code: string;
  image: string;
  thumbImage: string;
  imagePosition: string;
  location: string;
  locationDetail: string;
  enfoque: string;
  about: string;
  specialties: string[];
  procedures: string[];
  languages: string[];
}

/** Miniatura webp generada por scripts/optimize-images.mjs a partir de la imagen original. */
export function thumbOf(image: string): string {
  if (/-thumb\.webp$/i.test(image)) return image;
  return image.replace(/\.(jpe?g|png|webp)$/i, '-thumb.webp');
}

export interface CategoriaMedica {
  slug: string;
  name: string;
  icon: string;
}

function normalizeImagePosition(pos: string): string {
  const trimmed = pos.trim();
  if (!trimmed) return '';
  return /^\d+(\.\d+)?$/.test(trimmed) ? `${trimmed}%` : trimmed;
}

export async function getDirectorio(): Promise<Profesional[]> {
  const entries = await getCollection('directorio');
  return entries
    .sort((a, b) => a.data.name.trim().localeCompare(b.data.name.trim(), 'es'))
    .map((entry) => ({
      slug: entry.id,
      name: entry.data.name.trim(),
      role: entry.data.role.trim(),
      banner: entry.data.banner.trim(),
      code: (entry.data.code || '').trim(),
      image: entry.data.image.trim(),
      thumbImage: thumbOf(entry.data.image.trim()),
      imagePosition: normalizeImagePosition(entry.data.imagePosition || ''),
      location: (entry.data.location || 'NeoMed - Consulta Principal').trim(),
      locationDetail: (entry.data.locationDetail || 'Heredia, Costa Rica').trim(),
      enfoque: (entry.data.enfoque || '').trim(),
      about: (entry.data.about || '').trim(),
      specialties: (entry.data.specialties || []).map((s) => s.trim()).filter(Boolean),
      procedures: (entry.data.procedures || []).map((p) => p.trim()).filter(Boolean),
      languages: (entry.data.languages || ['Español']).map((l) => l.trim()).filter(Boolean),
    }));
}

export async function getCategoriasMedicas(): Promise<CategoriaMedica[]> {
  const entries = await getCollection('categoriasMedicas');
  return entries
    .map((entry) => ({
      slug: entry.id,
      name: entry.data.name,
      icon: entry.data.icon || '',
    }))
    .sort((a, b) => a.name.localeCompare(b.name, 'es'));
}
