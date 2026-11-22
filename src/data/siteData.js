// ============================================================
// FACHADA DE COMPATIBILIDAD DE DATOS (siteData)
// Agrega y re-exporta los módulos organizados en src/data/content/
// Manteniendo 100% de compatibilidad hacia atrás con el código existente.
// ============================================================
import { themeData } from './content/theme';
import { defaultLandingData } from './content/landing';
import { defaultNavigationData } from './content/navigation';
import { defaultSocialLinks } from './content/socialLinks';
import { defaultTechnologies } from './content/technologies';
import { defaultSkillsData } from './content/skills';
import { defaultFooterData } from './content/footer';
import { getIcon } from './registries/iconRegistry';

/**
 * Resuelve las habilidades de cada árbol vinculando los IDs de tecnologías
 * con el catálogo de herramientas y sus respectivos iconos de iconRegistry.
 */
export function buildResolvedSkillTrees(skillsConfig = defaultSkillsData, techList = defaultTechnologies) {
  const techMap = new Map(techList.map((t) => [t.id, t]));
  const resolved = {};

  Object.entries(skillsConfig).forEach(([key, group]) => {
    const skills = (group.technologies || [])
      .map((techId) => {
        const tech = techMap.get(techId);
        if (!tech) return null;
        return {
          id: tech.id,
          name: tech.name,
          icon: getIcon(tech.icon),
          category: tech.category,
        };
      })
      .filter(Boolean);

    resolved[key] = {
      id: group.id || key,
      label: group.label,
      core: group.core,
      skills,
      technologies: group.technologies,
    };
  });

  return resolved;
}

export const siteData = {
  // Tema
  theme: themeData,

  // Identidad y Hero
  nickname: defaultLandingData.hero.nickname,
  slogan: defaultLandingData.hero.slogan,
  heroDescription: defaultLandingData.hero.description,

  // Sobre mí
  aboutTitle: defaultLandingData.about.title,
  aboutDescription: defaultLandingData.about.description,

  // Navegación
  navLocalLinks: defaultNavigationData.localLinks,
  navPageLinks: defaultNavigationData.pageLinks,

  // Árboles de habilidades resueltos con componentes de iconos
  skillTrees: buildResolvedSkillTrees(defaultSkillsData, defaultTechnologies),

  // Footer y Enlaces Sociales
  footerText: defaultFooterData.text,
  footerTagline: defaultFooterData.tagline,
  socialLinks: defaultSocialLinks,

  // Landing completa estructurada
  landing: defaultLandingData,
  technologies: defaultTechnologies,
  skillsConfig: defaultSkillsData,
  navigation: defaultNavigationData,
  footer: defaultFooterData,
};

export default siteData;
