/**
 * Datos estructurados para la Landing Page de Serbew.
 */
export const defaultLandingData = {
  hero: {
    nickname: 'Serbew',
    slogan: 'De bocetos a proyectos',
    description: 'Bienvenido/a a mi portafolio, disfruta del recorrido.',
  },

  about: {
    title: 'Serbew',
    description: [
      { text: 'Ingeniero Multimedia', bold: true, color: 'primary' },
      { text: ' especializado en ' },
      { text: 'desarrollo de videojuegos', bold: true, color: 'primary' },
      { text: ', ' },
      { text: 'desarrollo web', bold: true, color: 'primary' },
      { text: ' y ' },
      { text: 'arte técnico', bold: true, color: 'secondary' },
      { text: '. Me apasiona transformar ideas en ' },
      { text: 'experiencias interactivas', bold: true, color: 'primary' },
      { text: ', combinando ' },
      { text: 'programación' },
      { text: ', ' },
      { text: 'diseño de sistemas' },
      { text: ', ' },
      { text: 'efectos visuales', bold: true, color: 'secondary' },
      { text: ' y ' },
      { text: 'herramientas digitales' },
      { text: ' para llevar un concepto desde sus primeros ' },
      { text: 'bocetos', bold: true, color: 'primary' },
      { text: ' hasta un ' },
      { text: 'producto funcional y atractivo', bold: true, color: 'primary' },
      { text: '. Disfruto explorar nuevas ' },
      { text: 'tecnologías', bold: true, color: 'secondary' },
      { text: ', crear ' },
      { text: 'soluciones innovadoras' },
      { text: ' y desarrollar proyectos que integren ' },
      { text: 'creatividad', bold: true, color: 'primary' },
      { text: ' y ' },
      { text: 'tecnología', bold: true, color: 'primary' },
      { text: ' de manera significativa.' },
    ],
  },

  featured: {
    sectionTitle: 'Proyectos y Experimentos',
    title: 'Proyectos y Experiencias',
    description:
      'Cada proyecto representa una oportunidad para aprender, experimentar y transformar ideas en experiencias interactivas. Desde sistemas de videojuegos y herramientas de desarrollo hasta aplicaciones web y efectos visuales, aquí encontrarás una muestra de mi crecimiento, creatividad y pasión por construir soluciones digitales.',
    buttonText: 'Explorar proyectos',
    buttonUrl: '/projects#projects',
    youtubeUrl: 'https://youtu.be/7kKMODi9Vtg',
  },

  statistics: [
    { id: 'years', label: 'Years Learning Game Development', value: 2 },
    { id: 'projects', label: 'Projects Completed', value: 4 },
    { id: 'jams', label: 'Game Jams Participated In', value: 6 },
  ],

  goals: [
    {
      id: 'goal-1',
      title: 'Alcanzar el nivel B2 de inglés',
      desc: 'Mejorar la fluidez, la comprensión y la comunicación técnica en inglés.',
      priority: 'Alta',
    },
    {
      id: 'goal-2',
      title: 'Completar un roadmap de desarrollo',
      desc: 'Finalizar uno de los roadmaps de mecánicas, sistemas o proyectos para fortalecer mis habilidades prácticas.',
      priority: 'Alta',
    },
    {
      id: 'goal-3',
      title: 'Comenzar mi camino en Unreal Engine',
      desc: 'Explorar las bases del motor, su flujo de trabajo y las herramientas fundamentales para futuros proyectos.',
      priority: 'Media',
    },
    {
      id: 'goal-4',
      title: 'Crear contenido para redes sociales',
      desc: 'Compartir proyectos, avances, aprendizajes y experimentos para documentar mi crecimiento como desarrollador.',
      priority: 'Baja',
    },
  ],

  education: [
    {
      id: 'edu-1',
      institution: 'Universidad de San Buenaventura',
      program: 'Ingenieria Multimedia',
      date: '2022 - 2026',
      desc: 'Estudios en diseño y desarrollo de contenido multimedia interactivo.',
    },
  ],
};
