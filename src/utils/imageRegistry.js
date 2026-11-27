/**
 * imageRegistry.js
 * ─────────────────────────────────────────────────────────────
 * Registro centralizado de TODAS las imágenes del portafolio.
 *
 * Usa `import.meta.glob` (eager) de Vite para importar de forma estática
 * cada imagen dentro de  src/assets/Images/  y exponerla como un mapa
 * organizado por carpeta.
 *
 * API pública:
 *   • imageRegistry        – Map<folder, {name, path, url}[]>
 *   • allImages            – {name, folder, path, url}[]   (lista plana)
 *   • getImagesByFolder(f)  – filtra por nombre de carpeta
 *   • getFolders()          – lista de nombres de carpeta disponibles
 *   • getImageUrl(path)     – devuelve la URL resuelta dado el path relativo
 */

// Importar TODAS las imágenes bajo src/assets/Images/ de forma eager (Vite las resuelve a URLs)
const imageModules = import.meta.glob(
  '../assets/Images/**/*.{png,jpg,jpeg,svg,webp,gif}',
  { eager: true, import: 'default' }
);

// ── Construir el registro ──────────────────────────────────

/** @type {Map<string, {name:string, folder:string, path:string, url:string}[]>} */
const registryMap = new Map();

/** @type {{name:string, folder:string, path:string, url:string}[]} */
const flatList = [];

Object.entries(imageModules).forEach(([relativePath, resolvedUrl]) => {
  // relativePath ej: "../assets/Images/Juego1/CristalMazmorra.png"
  // resolvedUrl  ej: "/src/assets/Images/Juego1/CristalMazmorra.png" (en dev) o hash en build

  // Extraer carpeta y nombre de archivo
  const parts = relativePath.replace('../assets/Images/', '').split('/');
  const folder = parts.length > 1 ? parts.slice(0, -1).join('/') : '__root__';
  const fileName = parts[parts.length - 1];

  const entry = {
    name: fileName,
    folder,
    path: relativePath,          // ruta relativa tal cual la usa import
    url: resolvedUrl,            // URL resuelta por Vite (sirve tanto en dev como build)
  };

  if (!registryMap.has(folder)) {
    registryMap.set(folder, []);
  }
  registryMap.get(folder).push(entry);
  flatList.push(entry);
});

// Ordenar cada carpeta por nombre
registryMap.forEach((entries) => entries.sort((a, b) => a.name.localeCompare(b.name)));
flatList.sort((a, b) => `${a.folder}/${a.name}`.localeCompare(`${b.folder}/${b.name}`));

// ── Exports ────────────────────────────────────────────────

/** Mapa completo  folder → imágenes */
export const imageRegistry = registryMap;

/** Lista plana de todas las imágenes */
export const allImages = flatList;

/** Devuelve las imágenes de una carpeta específica */
export function getImagesByFolder(folder) {
  return registryMap.get(folder) || [];
}

/** Lista de carpetas disponibles */
export function getFolders() {
  return Array.from(registryMap.keys()).sort();
}

/**
 * Dado un path (como los que guarda projectsData),
 * devuelve la URL resuelta por Vite. Funciona tanto en dev como en build.
 *
 * Acepta:
 *   • "/src/assets/Images/Juego1/CristalMazmorra.png"  (absolute src path)
 *   • "../assets/Images/Juego1/CristalMazmorra.png"     (relative import path)
 *   • URLs completas (http/https) y data-uri             (devueltas tal cual)
 */
export function getImageUrl(pathOrUrl) {
  if (!pathOrUrl) return null;
  if (typeof pathOrUrl !== 'string') return pathOrUrl;

  // Ya es una URL externa o data-uri → devolver tal cual
  if (pathOrUrl.startsWith('http') || pathOrUrl.startsWith('data:')) {
    return pathOrUrl;
  }

  // Buscar directamente por path relativo (import.meta.glob key)
  const foundDirect = flatList.find((img) => img.path === pathOrUrl);
  if (foundDirect) return foundDirect.url;

  // Si viene como "/src/assets/Images/..." convertir a path relativo "../assets/Images/..."
  if (pathOrUrl.startsWith('/src/assets/Images/')) {
    const relativePath = pathOrUrl.replace('/src/assets/Images/', '../assets/Images/');
    const found = flatList.find((img) => img.path === relativePath);
    if (found) return found.url;
  }

  // Fallback: intentar buscar por nombre de archivo
  const fileName = pathOrUrl.split('/').pop();
  const foundByName = flatList.find((img) => img.name === fileName);
  if (foundByName) return foundByName.url;

  // Si nada coincide, devolver el path original
  return pathOrUrl;
}
