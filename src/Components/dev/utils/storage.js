import { defaultLandingData } from '../../../data/content/landing';
import { defaultNavigationData } from '../../../data/content/navigation';
import { defaultSocialLinks } from '../../../data/content/socialLinks';
import { defaultTechnologies } from '../../../data/content/technologies';
import { defaultSkillsData } from '../../../data/content/skills';
import { defaultFooterData } from '../../../data/content/footer';

const STORAGE_KEY = 'serbew_content_editor_data';

export const initialDataState = {
  landing: defaultLandingData,
  navigation: defaultNavigationData,
  socialLinks: defaultSocialLinks,
  technologies: defaultTechnologies,
  skills: defaultSkillsData,
  footer: defaultFooterData,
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
 * Genera el código JavaScript listo para copiar y pegar en los archivos de src/data/content/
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
