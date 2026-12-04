/**
 * ============================================================================
 * CARTA DIGITAL DE EL CARRO 10 (@elcarro10_) — SOLO LECTURA
 * ============================================================================
 * Archivo desacoplado para actualizar precios, videos (.mp4) o imágenes
 * (.webp/.jpg) y marcar productos agotados editando una sola línea.
 * ============================================================================
 */

export type MenuCategoryId =
  | 'todos'
  | 'mechadas'
  | 'completos'
  | 'papas'
  | 'bebestibles';

export interface CategoryOption {
  id: MenuCategoryId;
  label: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'todos'>;
  categoryLabel: string;
  price: number;
  description: string;
  ingredients: string[];
  image: string;
  /** Ruta opcional a video corto (.mp4) generado con Google Flow */
  videoSrc?: string;
  available: boolean;
  star?: boolean;
}

export interface ClassicIngredient {
  id: string;
  label: string;
  detail: string;
  accentColor: string;
}

export interface ClassicShowcaseItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  description: string;
  videoSrc: string;
  posterImage: string;
  ingredientsBreakdown: ClassicIngredient[];
}

export const BUSINESS_INFO = {
  brandName: 'EL CARRO 10',
  logoSrc: '/assets/logo-carro10.png',
  handle: '@elcarro10_',
  instagramUrl: 'https://www.instagram.com/elcarro10_/',
  mapsUrl: 'https://maps.google.com/?q=Plaza+de+San+Nicolas,+Nuble,+Chile',
  locationTitle: 'Plaza de San Nicolás',
  locationRegion: 'Región de Ñuble, Chile',
  locationReference: 'Punto fijo de comida al paso · Costado norte de la plaza.',
  marqueeText:
    '★ EL CARRO 10 · PLAZA DE SAN NICOLÁS ★ CALIDAD, SABOR Y RAPIDEZ EN CADA BOCADO ★ MAYO CASERA · PALTA MOLIDA AL MOMENTO',
  hours: [
    { days: 'Martes a Jueves', time: '18:30 – 00:00 hrs' },
    { days: 'Viernes y Sábado', time: '18:30 – 01:30 hrs' },
    { days: 'Domingo', time: '18:30 – 23:30 hrs' },
    { days: 'Lunes', time: 'Cerrado' },
  ],
} as const;

export const CATEGORIES: CategoryOption[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'mechadas', label: 'Mechadas & Churrascos' },
  { id: 'completos', label: 'Completos & As' },
  { id: 'papas', label: 'Papas Fritas' },
  { id: 'bebestibles', label: 'Bebestibles' },
];

export const HERO_MEDIA = {
  videoSrc: '/assets/aistudio/burgervideo_bcf560a3.mp4',
  posterImage: '/src/assets/images/hero_mechada_gourmet_1796352683059.jpg',
  durationSeconds: 12.0,
} as const;

export interface ExtraItem {
  id: string;
  name: string;
  detail: string;
  price: number | null;
}

export const EXTRAS_ITEMS: ExtraItem[] = [
  {
    id: 'extra-palta',
    name: 'Palta Hass Molida Extra',
    detail: 'Porción adicional preparada al momento',
    price: 1200,
  },
  {
    id: 'extra-queso',
    name: 'Queso Mantecoso Fundido',
    detail: 'Doble lámina derretida a la plancha',
    price: 1000,
  },
  {
    id: 'extra-tocino',
    name: 'Tocino Ahumado Crujiente',
    detail: 'Tiras doradas a fuego alto',
    price: 1200,
  },
  {
    id: 'extra-cheddar',
    name: 'Salsa Cheddar Tibia',
    detail: 'Ideal para sumar a tus papas o sándwich',
    price: 1000,
  },
  {
    id: 'extra-huevo',
    name: 'Huevo a la Plancha',
    detail: 'Yema jugosa o bien cocida a elección',
    price: 800,
  },
  {
    id: 'extra-cebolla',
    name: 'Cebolla Caramelizada',
    detail: 'Salteada lentamente con toque dulce',
    price: 700,
  },
  {
    id: 'extra-pebre',
    name: 'Pebre o Ají de la Casa',
    detail: 'Preparación fresca diaria',
    price: null,
  },
];

export const CLASSICS_SHOWCASE: ClassicShowcaseItem[] = [
  {
    id: 'classic-mechada-xray',
    indexLabel: '01. Radiografía de nuestra estrella',
    title: 'Mechada Italiana · Capa por Capa',
    subtitle: 'Toca o pasa el cursor por cada capa para descubrir el toque casero',
    description:
      'Cada preparación sale al instante desde la plancha: carne mechada de cocción lenta, palta Hass molida al momento y mayo casera entre pan frica dorado.',
    videoSrc: '/assets/papas-ambiente.mp4',
    posterImage: '/src/assets/images/clasicos_texturas_gourmet_1796353751420.jpg',
    ingredientsBreakdown: [
      {
        id: 'pan-frica-top',
        label: 'Pan frica arriba',
        detail: 'Tapa dorada con corteza crujiente y ajonjolí tostado para sellar el calor.',
        accentColor: '#FBC02D',
      },
      {
        id: 'mayo-casera',
        label: 'Mayo casera',
        detail: 'Receta propia cremosa y suave preparada cada tarde en el carro, sin sellos.',
        accentColor: '#F5F5F5',
      },
      {
        id: 'palta-hass',
        label: 'Palta Hass molida',
        detail: 'Palta fresca molida a mano al momento con un toque exacto de sal de mar.',
        accentColor: '#7CB342',
      },
      {
        id: 'tomate-fresco',
        label: 'Tomate fresco',
        detail: 'Corte diario jugoso y frío que aporta frescura frente a la plancha caliente.',
        accentColor: '#EF4444',
      },
      {
        id: 'carne-mechada',
        label: 'Carne mechada jugosa',
        detail: 'Posta braseada durante horas en su propio caldo especiado hasta deshilacharse.',
        accentColor: '#D92323',
      },
      {
        id: 'pan-base',
        label: 'Pan base abajo',
        detail: 'Base sellada en plancha para mantener firmeza y sostener todo el jugo sin romperse.',
        accentColor: '#FBC02D',
      },
    ],
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'mechada-italiana',
    name: 'Mechada Italiana',
    category: 'mechadas',
    categoryLabel: 'Mechadas & Churrascos',
    price: 6800,
    description:
      'Pan frica artesanal tostado, carne mechada jugosa de cocción lenta, palta molida fresca, tomate en cubos y mayo casera.',
    ingredients: ['pan frica', 'carne mechada', 'palta', 'tomate', 'mayo casera'],
    image: '/src/assets/images/hero_mechada_gourmet_1796352683059.jpg',
    videoSrc: '/assets/menu-mechada.mp4',
    available: true,
    star: true,
  },
  {
    id: 'churrasco-luco',
    name: 'Churrasco Barros Luco',
    category: 'mechadas',
    categoryLabel: 'Mechadas & Churrascos',
    price: 6500,
    description:
      'Láminas de posta selladas a la plancha con abundante queso mantecoso fundido en pan frica tibio.',
    ingredients: ['pan frica', 'churrasco', 'vacuno', 'queso mantecoso'],
    image: '/src/assets/images/churrasco_mechada_plancha_1796352684103.jpg',
    videoSrc: '/assets/menu-churrasco.mp4',
    available: true,
  },
  {
    id: 'completo-italiano',
    name: 'Completo Italiano XL',
    category: 'completos',
    categoryLabel: 'Completos & As',
    price: 3800,
    description:
      'Pan copihue dorado, vienesa a la plancha, tomate fresco picado, palta cremosa molida y mayo casera.',
    ingredients: ['pan', 'vienesa', 'palta', 'tomate', 'mayo casera'],
    image: '/src/assets/images/completo_italiano_gourmet_1796352683595.jpg',
    videoSrc: '/assets/menu-completo.mp4',
    available: true,
    star: true,
  },
  {
    id: 'as-italiano',
    name: 'As Italiano de Vacuno',
    category: 'completos',
    categoryLabel: 'Completos & As',
    price: 5200,
    description:
      'Pan de completo XL con tiras de churrasco a la plancha, palta molida, tomate fresco y mayo de la casa.',
    ingredients: ['pan', 'churrasco', 'vacuno', 'palta', 'tomate', 'mayo'],
    image: '/src/assets/images/as_italiano_gourmet_1796353749126.jpg',
    videoSrc: '/assets/menu-as.mp4',
    available: false,
  },
  {
    id: 'papas-cheddar-tocino',
    name: 'Papas Cheddar & Tocino',
    category: 'papas',
    categoryLabel: 'Papas Fritas',
    price: 5500,
    description:
      'Porción abundante de papas fritas crujientes con salsa cheddar tibia, salsa ahumada de la casa y ciboulette fresco.',
    ingredients: ['papas fritas', 'cheddar', 'queso', 'tocino', 'ciboulette'],
    image: '/src/assets/images/papas_fritas_gourmet_1796352682974.jpg',
    videoSrc: '/assets/menu-papas-cheddar.mp4',
    available: true,
    star: true,
  },
  {
    id: 'papas-clasicas',
    name: 'Papas Fritas Clásicas',
    category: 'papas',
    categoryLabel: 'Papas Fritas',
    price: 3500,
    description:
      'Papas doradas de doble fritura con sal de mar y pocillo de mayo casera. Crocantes por fuera y suaves por dentro.',
    ingredients: ['papas fritas', 'sal', 'mayo casera'],
    image: '/src/assets/images/papas_clasicas_sal_1796353748658.jpg',
    videoSrc: '/assets/menu-papas-clasicas.mp4',
    available: true,
  },
  {
    id: 'bebida-lata',
    name: 'Bebida Lata 350cc',
    category: 'bebestibles',
    categoryLabel: 'Bebestibles',
    price: 1500,
    description:
      'Variedades tradicionales bien frías para acompañar tu preparación al paso.',
    ingredients: ['bebida', 'cola', 'limon', 'naranja', 'fria'],
    image: '/src/assets/images/bebestibles_frias_1796352685238.jpg',
    available: true,
  },
  {
    id: 'limonada-menta',
    name: 'Limonada Menta Jengibre',
    category: 'bebestibles',
    categoryLabel: 'Bebestibles',
    price: 2200,
    description:
      'Jugo de limón natural recién exprimido con hojas de menta fresca, toque de jengibre y hielo.',
    ingredients: ['limon', 'menta', 'jengibre', 'hielo', 'jugo natural'],
    image: '/src/assets/images/limonada_menta_jengibre_1796353748804.jpg',
    available: true,
  },
];
