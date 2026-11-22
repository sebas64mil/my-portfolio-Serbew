/**
 * Configuración del árbol de habilidades (Skill Tree).
 * Define categorías, elemento central (core) y las tecnologías relacionadas (referenciando IDs).
 */
export const defaultSkillsData = {
  gamedev: {
    id: 'gamedev',
    label: 'Game Dev',
    core: 'Desarrollo de Videojuegos',
    technologies: [
      'unity',
      'csharp',
      'game-design',
      'ui-systems',
      'vfx',
      'vrchat',
    ],
  },
  webdev: {
    id: 'webdev',
    label: 'Web Dev',
    core: 'Desarrollo Web',
    technologies: [
      'react',
      'javascript',
      'threejs',
      'tailwind',
      'html',
      'css',
      'vite',
      'nodejs',
      'vuejs',
      'wordpress',
      'web-design',
    ],
  },
  extras: {
    id: 'extras',
    label: 'Extras',
    core: 'Herramientas Extra',
    technologies: [
      'photoshop',
      'illustrator',
      'figma',
      'git',
      'github',
      'blender',
      'aseprite',
      'substance',
      'davinci',
    ],
  },
};
