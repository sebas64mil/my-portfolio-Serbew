import cvPdf from '../../assets/Docs/hoja_de_vida_jsrv.pdf';

/**
 * Enlaces de redes sociales y profesionales.
 * Los iconos se resuelven mediante el iconRegistry.
 */
export const defaultSocialLinks = [
  {
    id: 'github',
    label: 'GitHub',
    platform: 'GitHub',
    url: 'https://github.com/sebas64mil',
    icon: 'github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    platform: 'LinkedIn',
    url: 'https://linkedin.com/in/juan-sebastian-rincon-villamil-26a38a340/',
    icon: 'linkedin',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    platform: 'Instagram',
    url: 'https://instagram.com/serbew__/',
    icon: 'instagram',
  },
  {
    id: 'behance',
    label: 'Behance',
    platform: 'Behance',
    url: 'https://www.behance.net/juanserincon5',
    icon: 'behance',
  },
  {
    id: 'artstation',
    label: 'ArtStation',
    platform: 'ArtStation',
    url: 'https://www.artstation.com/sibastemil64',
    icon: 'artstation',
  },
  {
    id: 'itchio',
    label: 'Itch.io',
    platform: 'Itch.io',
    url: 'https://serbew.itch.io',
    icon: 'itchio',
  },
  {
    id: 'cv',
    label: 'CV',
    platform: 'CV',
    url: cvPdf,
    icon: 'cv',
  },
];
