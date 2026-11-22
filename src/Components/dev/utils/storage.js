import { defaultLandingData } from '../../../data/content/landing';
import { defaultNavigationData } from '../../../data/content/navigation';
import { defaultSocialLinks } from '../../../data/content/socialLinks';
import { defaultTechnologies } from '../../../data/content/technologies';
import { defaultSkillsData } from '../../../data/content/skills';
import { defaultFooterData } from '../../../data/content/footer';
import { webProjects, gameProjects, systemsProjects } from '../../../data/projectsData';
import { roadmaps as defaultRoadmaps } from '../../../data/roadmapData';

const STORAGE_KEY = 'serbew_content_editor_data';

export const initialDataState = {
  landing: defaultLandingData,
  navigation: defaultNavigationData,
  socialLinks: defaultSocialLinks,
  technologies: defaultTechnologies,
  skills: defaultSkillsData,
  footer: defaultFooterData,
  projects: {
    webProjects: webProjects || [],
    gameProjects: gameProjects || [],
    systemsProjects: systemsProjects || [],
  },
  roadmaps: defaultRoadmaps || [],
};

/**
 * Carga el contenido desde localStorage o recurre a los defaults
 */
export function loadContentState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialDataState;
    const parsed = JSON.parse(raw);
    return {
      landing: parsed.landing || defaultLandingData,
      navigation: parsed.navigation || defaultNavigationData,
      socialLinks: parsed.socialLinks || defaultSocialLinks,
      technologies: parsed.technologies || defaultTechnologies,
      skills: parsed.skills || defaultSkillsData,
      footer: parsed.footer || defaultFooterData,
      projects: parsed.projects || initialDataState.projects,
      roadmaps: parsed.roadmaps || defaultRoadmaps,
    };
  } catch (err) {
    console.error('Error al cargar datos desde localStorage:', err);
    return initialDataState;
  }
}

/**
 * Guarda el contenido actual en localStorage
 */
export function saveContentState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Error al guardar datos en localStorage:', err);
  }
}

/**
 * Restaura los datos originales eliminando localStorage
 */
export function resetContentState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return initialDataState;
  } catch (err) {
    console.error('Error al resetear datos:', err);
    return initialDataState;
  }
}

/**
 * Comprueba si existen cambios modificados respecto al estado inicial
 */
export function hasUnsavedChanges(currentState) {
  return JSON.stringify(currentState) !== JSON.stringify(initialDataState);
}

/**
 * Formatea un elemento individual como fragmento (snippet) de código JS/JSON
 * listo para pegar en los arreglos de archivos fuente.
 */
export function formatItemSnippet(item, type) {
  if (!item) return '';

  switch (type) {
    case 'social':
      return `{\n  id: '${item.id || ''}',\n  label: '${item.label || ''}',\n  platform: '${item.platform || item.label || ''}',\n  url: '${item.url || ''}',\n  icon: '${item.icon || 'github'}'\n},`;

    case 'technology':
      return `{\n  id: '${item.id || ''}',\n  name: '${item.name || ''}',\n  icon: '${item.icon || ''}',\n  category: '${item.category || 'tools'}'\n},`;

    case 'navLocal':
      return `{\n  id: '${item.id || ''}',\n  label: '${item.label || ''}',\n  href: '${item.href || '#seccion'}'\n},`;

    case 'navPage':
      return `{\n  id: '${item.id || ''}',\n  label: '${item.label || ''}',\n  path: '${item.path || item.href || ''}',\n  href: '${item.href || item.path || ''}'\n},`;

    case 'stat':
      return `{\n  id: '${item.id || ''}',\n  label: '${item.label || ''}',\n  value: ${item.value || 0}\n},`;

    case 'goal':
      return `{\n  id: '${item.id || ''}',\n  title: '${item.title || ''}',\n  desc: '${item.desc || ''}',\n  priority: '${item.priority || 'Media'}'\n},`;

    case 'education':
      return `{\n  id: '${item.id || ''}',\n  institution: '${item.institution || ''}',\n  program: '${item.program || ''}',\n  date: '${item.date || ''}',\n  desc: '${item.desc || ''}'\n},`;

    case 'skillTreeBranch':
      return `'${item.id || ''}': {\n  id: '${item.id || ''}',\n  label: '${item.label || ''}',\n  core: '${item.core || ''}',\n  technologies: ${JSON.stringify(item.technologies || [], null, 4)}\n},`;

    case 'project': {
      const extended = item.extendedDetails
        ? `\`\n${item.extendedDetails.trim()}\n\``
        : `\`\``;
      return `{\n  id: '${item.id}',\n  category: '${item.category || 'Game'}',\n  title: '${item.title || ''}',\n  summary: '${item.summary || ''}',\n  coverImage: ${typeof item.coverImage === 'string' && item.coverImage.startsWith('data:') ? `'${item.coverImage}'` : (item.coverImage ? (typeof item.coverImage === 'string' ? `'${item.coverImage}'` : 'coverImage') : 'null')},\n  youtubeUrl: ${item.youtubeUrl ? `'${item.youtubeUrl}'` : 'null'},\n  tools: ${JSON.stringify(item.tools || [])},\n  extendedDetails: ${extended},\n  images: [],\n  publishPlatform: '${item.publishPlatform || ''}',\n  publishUrl: '${item.publishUrl || ''}',\n  gameTypes: ${JSON.stringify(item.gameTypes || [])}\n},`;
    }

    case 'roadmap':
      return `{\n  id: '${item.id}',\n  title: '${item.title}',\n  tag: '${item.tag || 'Mecánicas'}',\n  description: '${item.description || ''}',\n  nodes: ${JSON.stringify(item.nodes || [], null, 4)}\n},`;

    case 'roadmapNode':
      return `{\n  id: '${item.id}',\n  label: '${item.label}',\n  desc: '${item.desc || ''}',\n  completed: ${item.completed ? 'true' : 'false'}${item.videoUrl ? `,\n  videoUrl: '${item.videoUrl}'` : ''}\n},`;

    default:
      return JSON.stringify(item, null, 2);
  }
}

/**
 * Descarga un archivo JSON en el navegador
 */
export function downloadJSON(filename, data) {
  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Genera el código JavaScript listo para copiar y pegar en los archivos de src/data/
 */
export function generateJSCode(moduleName, data) {
  const json = JSON.stringify(data, null, 2);
  switch (moduleName) {
    case 'landing':
      return `/**\n * Datos estructurados para la Landing Page de Serbew.\n */\nexport const defaultLandingData = ${json};\n`;
    case 'navigation':
      return `/**\n * Configuración de navegación del sitio.\n */\nexport const defaultNavigationData = ${json};\n`;
    case 'socialLinks':
      return `import cvPdf from '../../assets/Docs/hoja_de_vida_jsrv.pdf';\n\n/**\n * Enlaces de redes sociales y profesionales.\n */\nexport const defaultSocialLinks = ${json.replace(/"url":\s*"[^"]*hoja_de_vida_jsrv\.pdf[^"]*"/g, '"url": cvPdf')};\n`;
    case 'technologies':
      return `/**\n * Catálogo independiente de tecnologías y herramientas.\n */\nexport const defaultTechnologies = ${json};\n`;
    case 'skills':
      return `/**\n * Configuración del árbol de habilidades (Skill Tree).\n */\nexport const defaultSkillsData = ${json};\n`;
    case 'footer':
      return `export const defaultFooterData = ${json};\n`;
    case 'projects':
      return `// Colección de Proyectos del portafolio\nexport const webProjects = ${JSON.stringify(data.webProjects || [], null, 2)};\n\nexport const gameProjects = ${JSON.stringify(data.gameProjects || [], null, 2)};\n\nexport const systemsProjects = ${JSON.stringify(data.systemsProjects || [], null, 2)};\n`;
    case 'roadmaps':
      return `// Roadmaps y rutas de aprendizaje/mecánicas\nexport const roadmaps = ${JSON.stringify(data, null, 2)};\n`;
    default:
      return json;
  }
}

/**
 * Copia texto al portapapeles
 */
export async function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  // Fallback
  const textarea = document.createElement('textarea');
  textarea.value = text;
  document.body.appendChild(textarea);
  textarea.select();
  const successful = document.execCommand('copy');
  document.body.removeChild(textarea);
  return successful;
}
