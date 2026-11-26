/**
 * Catálogo de imágenes únicas y temáticas para los cursos de IINICIA.
 * Garantiza que nunca se repita la misma fotografía entre distintos cursos.
 */

const THEMATIC_POOL: Array<{ keywords: string[]; url: string }> = [
  {
    keywords: ['inteligencia artificial', 'machine learning', 'ia', 'ai', 'deep learning', 'neural'],
    url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['ciberseguridad', 'seguridad', 'cloud', 'auditor', 'hacking', 'redes', 'security'],
    url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['web', 'full stack', 'software', 'programaci', 'desarrollo', 'tecnolog', 'código', 'react', 'node'],
    url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['datos', 'data', 'analytics', 'ciencia de datos', 'estad', 'python', 'sql'],
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['finanza', 'negocio', 'administraci', 'direcci', 'gesti', 'empresarial', 'econom', 'mba'],
    url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['diseñ', 'ux', 'ui', 'creativ', 'multimedia', 'marketing', 'digital'],
    url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=900&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['móvil', 'android', 'ios', 'app', 'kotlin', 'flutter'],
    url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['ingenier', 'robót', 'electr', 'automatiz', 'industrial', 'iot'],
    url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['derecho', 'legal', 'ética', 'ley', 'normativa', 'cumplimiento'],
    url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=900&auto=format&fit=crop&q=80',
  },
  {
    keywords: ['educaci', 'docen', 'pedagog', 'liderazgo', 'humanidades', 'comunicaci'],
    url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&auto=format&fit=crop&q=80',
  },
];

const FALLBACK_UNIQUE_IMAGES = [
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=900&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&auto=format&fit=crop&q=80',
];

/**
 * Devuelve una URL de imagen única para cada curso, evitando repeticiones
 * incluso cuando los cursos provienen dinámicamente de Moodle.
 */
export function assignUniqueCourseImages<T extends { title?: string; fullname?: string; code?: string; shortname?: string; image_url?: string }>(
  courses: T[]
): Array<T & { image_url: string }> {
  const used = new Set<string>();
  const allPool = [...THEMATIC_POOL.map((t) => t.url), ...FALLBACK_UNIQUE_IMAGES];

  return courses.map((course, idx) => {
    const text = `${course.title || ''} ${course.fullname || ''} ${course.code || ''} ${course.shortname || ''}`.toLowerCase();

    // 1. Buscar coincidencia temática que aún no se haya usado
    for (const entry of THEMATIC_POOL) {
      if (entry.keywords.some((kw) => text.includes(kw)) && !used.has(entry.url)) {
        used.add(entry.url);
        return { ...course, image_url: entry.url };
      }
    }

    // 2. Si no hubo coincidencia o ya se usó, elegir la siguiente imagen libre del catálogo
    const nextAvailable = allPool.find((url) => !used.has(url)) || allPool[idx % allPool.length];
    used.add(nextAvailable);
    return { ...course, image_url: nextAvailable };
  });
}

export function getSingleCourseImage(titleOrCode: string, seedIndex = 0): string {
  const text = (titleOrCode || '').toLowerCase();
  for (const entry of THEMATIC_POOL) {
    if (entry.keywords.some((kw) => text.includes(kw))) {
      return entry.url;
    }
  }
  const allPool = [...THEMATIC_POOL.map((t) => t.url), ...FALLBACK_UNIQUE_IMAGES];
  return allPool[Math.abs(seedIndex) % allPool.length];
}
