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
 * Dado un path relativo (como los que guarda projectsData),
 * devuelve la URL resuelta. Si ya es una URL/data‑uri, la devuelve tal cual.
 */
export function getImageUrl(pathOrUrl) {
  if (!pathOrUrl) return null;
  // Ya es una URL resuelta o data‑uri
  if (typeof pathOrUrl === 'string' && (pathOrUrl.startsWith('http') || pathOrUrl.startsWith('data:') || pathOrUrl.startsWith('/'))) {
    return pathOrUrl;
  }
  // Es un path relativo — buscar en el registro
  const found = flatList.find((img) => img.path === pathOrUrl);
  return found ? found.url : pathOrUrl;
}
