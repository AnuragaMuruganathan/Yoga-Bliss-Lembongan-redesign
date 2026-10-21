import map from '@/content/image-map.json';

const imageMap = map as Record<string, string>;

/** Resolve an original Showit image id ("<key>/<file>") to its local path. */
export const img = (id: string) => imageMap[id] ?? id;
