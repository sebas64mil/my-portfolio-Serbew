/**
 * Configuración de navegación del sitio.
 * Distingue enlaces locales (anclas en página) y enlaces a otras páginas.
 */
export const defaultNavigationData = {
  localLinks: [
    { id: 'hero', label: 'Inicio', href: '#hero' },
    { id: 'about', label: 'Sobre mí', href: '#about' },
    { id: 'skills', label: 'Herramientas', href: '#skills' },
    { id: 'projects-section', label: 'Proyectos', href: '#Proyectos' },
    { id: 'stats', label: 'Estadísticas', href: '#stats' },
    { id: 'goals', label: 'Metas', href: '#goals' },
    { id: 'education', label: 'Educación', href: '#education' },
  ],
  pageLinks: [
    { id: 'projects-page', label: 'Proyectos', path: '/projects', href: '/projects' },
    { id: 'contact-page', label: 'Contacto', path: '/contact', href: '/contact' },
  ],
};
