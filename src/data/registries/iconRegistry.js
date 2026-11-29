import {
  FaUnity,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaFigma,
  FaVuejs,
  FaLayerGroup,
  FaMagic,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaGamepad,
  FaFileAlt,
  FaBehance,
  FaArtstation,
} from 'react-icons/fa';

import {
  TbBrandCSharp,
  TbBrandBlender,
  TbBrandThreejs,
  TbBrandJavascript,
  TbBrandHtml5,
  TbBrandCss3,
  TbBrandVite,
  TbBrandAdobePhotoshop,
  TbBrandAdobeIllustrator,
} from 'react-icons/tb';

import { FaWordpress } from 'react-icons/fa6';
import { RiTailwindCssFill } from 'react-icons/ri';
import { MdSportsEsports, MdOutlineWeb } from 'react-icons/md';
import { SiVrchat, SiDavinciresolve, SiFirebase } from 'react-icons/si';

import { BsTypescript 


} from "react-icons/bs";

import AsepriteIcon from '../../Components/IconsExcepcion/AsepriteIcon.jsx';
import SubstancePainterIcon from '../../Components/IconsExcepcion/SubstanceIcon.jsx';

/**
 * Registro centralizado de iconos del portafolio.
 * Mapea identificadores de texto (strings) con componentes React/SVG.
 */
export const iconRegistry = {
  // Tecnologías Game Dev
  unity: FaUnity,
  csharp: TbBrandCSharp,
  'game-design': MdSportsEsports,
  'ui-systems': FaLayerGroup,
  vfx: FaMagic,
  vrchat: SiVrchat,

  // Tecnologías Web Dev
  react: FaReact,
  javascript: TbBrandJavascript,
  threejs: TbBrandThreejs,
  tailwind: RiTailwindCssFill,
  html: TbBrandHtml5,
  css: TbBrandCss3,
  vite: TbBrandVite,
  nodejs: FaNodeJs,
  vuejs: FaVuejs,
  wordpress: FaWordpress,
  'web-design': MdOutlineWeb,
  firebase: SiFirebase,
  typescript: BsTypescript,

  // Tecnologías Extras & Diseño
  photoshop: TbBrandAdobePhotoshop,
  illustrator: TbBrandAdobeIllustrator,
  figma: FaFigma,
  git: FaGitAlt,
  github: FaGithub,
  blender: TbBrandBlender,
  aseprite: AsepriteIcon,
  substance: SubstancePainterIcon,
  davinci: SiDavinciresolve,

  // Redes Sociales y enlaces
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  behance: FaBehance,
  artstation: FaArtstation,
  itchio: FaGamepad,
  cv: FaFileAlt,
};

/**
 * Obtiene el componente de icono según su clave.
 * Si no se encuentra, retorna null de forma segura.
 */
export const getIcon = (key) => {
  if (!key) return null;
  return iconRegistry[key] || null;
};
