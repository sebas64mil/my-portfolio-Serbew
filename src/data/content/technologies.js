/**
 * Catálogo independiente de tecnologías y herramientas.
 * Se registran una sola vez y se pueden reutilizar en Skills, Proyectos, etc.
 */
export const defaultTechnologies = [
  // Game Dev
  { id: 'unity', name: 'Unity', icon: 'unity', category: 'game-development' },
  { id: 'csharp', name: 'C#', icon: 'csharp', category: 'game-development' },
  { id: 'game-design', name: 'Game Design', icon: 'game-design', category: 'game-development' },
  { id: 'ui-systems', name: 'UI Systems', icon: 'ui-systems', category: 'game-development' },
  { id: 'vfx', name: 'VFX', icon: 'vfx', category: 'game-development' },
  { id: 'vrchat', name: 'VRChat', icon: 'vrchat', category: 'game-development' },

  // Web Dev
  { id: 'react', name: 'React', icon: 'react', category: 'web-development' },
  { id: 'javascript', name: 'JavaScript', icon: 'javascript', category: 'web-development' },
  { id: 'threejs', name: 'Three.js', icon: 'threejs', category: 'web-development' },
  { id: 'tailwind', name: 'Tailwind', icon: 'tailwind', category: 'web-development' },
  { id: 'html', name: 'HTML', icon: 'html', category: 'web-development' },
  { id: 'css', name: 'CSS', icon: 'css', category: 'web-development' },
  { id: 'vite', name: 'Vite', icon: 'vite', category: 'web-development' },
  { id: 'nodejs', name: 'Node.js', icon: 'nodejs', category: 'web-development' },
  { id: 'vuejs', name: 'Vue.js', icon: 'vuejs', category: 'web-development' },
  { id: 'wordpress', name: 'WordPress', icon: 'wordpress', category: 'web-development' },
  { id: 'web-design', name: 'Web Design', icon: 'web-design', category: 'web-development' },

  // Extras
  { id: 'photoshop', name: 'Photoshop', icon: 'photoshop', category: 'design' },
  { id: 'illustrator', name: 'Illustrator', icon: 'illustrator', category: 'design' },
  { id: 'figma', name: 'Figma', icon: 'figma', category: 'design' },
  { id: 'git', name: 'Git', icon: 'git', category: 'tools' },
  { id: 'github', name: 'GitHub', icon: 'github', category: 'tools' },
  { id: 'blender', name: 'Blender 3D', icon: 'blender', category: '3d' },
  { id: 'aseprite', name: 'Aseprite', icon: 'aseprite', category: 'art' },
  { id: 'substance', name: 'Substance Painter', icon: 'substance', category: 'art' },
  { id: 'davinci', name: 'DaVinci Resolve', icon: 'davinci', category: 'video' },
];
