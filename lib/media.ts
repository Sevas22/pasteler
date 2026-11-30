/**
 * Imágenes de marca en `/public/images` (fotografía de producto, logotipos y piezas gráficas).
 */

import { formatCategoriaLabel } from "@/lib/data/productos-helpers"
import type { Producto } from "@/lib/types/producto"

export type GalleryItem = {
  id: string
  /** Slug del producto en `/productos/[slug]` */
  productSlug: string
  nombre: string
  src: string
  alt: string
  tag: string
  size: string
  /** Logos y piezas gráficas: evita recortes agresivos */
  contain?: boolean
}

/** Carrusel a pantalla completa del hero — fotos Daliza con logo */
export const HERO_CAROUSEL = [
  { src: "/images/producto-cheesecake-maracuya-daliza.png", alt: "Cheesecake de maracuyá Daliza" },
  { src: "/images/producto-pastel-tiramisu-daliza.png", alt: "Pastel estilo tiramisú Daliza" },
  { src: "/images/producto-tartas-fruta-daliza.png", alt: "Tartas de fruta fresca Daliza" },
  { src: "/images/producto-torta-mousse-chocolate-daliza.png", alt: "Torta mousse de chocolate Daliza" },
  { src: "/images/producto-mousse-fresa-individual-daliza.png", alt: "Mousse de fresa individual Daliza" },
  { src: "/images/producto-mousse-frutos-rojos-daliza.png", alt: "Mousse de frutos rojos Daliza" },
] as const

/** Disposición del grid (4 columnas en md+) — una tarjeta por producto del catálogo */
const GALLERY_LAYOUT: readonly { size: string; contain?: boolean }[] = [
  { size: "col-span-2 row-span-2" },
  { size: "col-span-2" },
  { size: "col-span-1" },
  { size: "col-span-1" },
  { size: "col-span-2" },
  { size: "col-span-2" },
  { size: "col-span-2" },
]

/** Galería: una vista por producto; enlaces a `/productos/[slug]` */
export function buildGalleryItems(productos: readonly Producto[]): GalleryItem[] {
  return productos.map((p, i) => {
    const layout = i % 9 === 0 ? { size: "col-span-2 row-span-2", contain: false } : { size: "col-span-1", contain: false }
    return {
      id: p.slug,
      productSlug: p.slug,
      nombre: p.nombre,
      src: p.imagen,
      alt: `${p.nombre}: ${p.descripcion}`,
      tag: formatCategoriaLabel(p.categoria),
      size: layout.size,
      ...(layout.contain ? { contain: layout.contain } : {}),
    }
  })
}

/** Banners editados (carpeta `public/images/banners`). */
export const BANNERS = {
  /**
   * `lado`: dónde queda libre la foto para poner el texto encima.
   * `encuadre`: qué parte de la foto se conserva cuando la pantalla la recorta. En pantallas más
   *   angostas que la foto se recorta por los lados (manda la X: se conserva el lado del texto para
   *   empujar las tortas lejos de él); en pantallas más anchas se recorta arriba/abajo (manda la Y).
   * `zoom`: punto desde el que se amplía. Va en el borde de las tortas que mira al texto, para que
   *   al crecer se alejen del texto en vez de montarse sobre él.
   */
  hero: [
    {
      src: "/images/banners/hero-tortas-surtido.webp",
      alt: "Tortas y cheesecakes Daliza decorados con fresas",
      lado: "izquierda",
      encuadre: "0% 45%",
      zoom: "45% 55%",
    },
    {
      src: "/images/banners/hero-cheesecake-maracuya.webp",
      alt: "Torta con cheesecake de maracuyá Daliza con cinta roja, fresa y chocolate",
      lado: "derecha",
      encuadre: "80% 50%",
      zoom: "50% 60%",
    },
    {
      src: "/images/banners/hero-cheesecake-mango.webp",
      alt: "Torta con cheesecake Daliza con cinta negra, fresa y chocolate sobre mármol",
      lado: "derecha",
      encuadre: "34% 50%",
      zoom: "33% 55%",
    },
    {
      src: "/images/banners/hero-cheesecake-mora.webp",
      alt: "Torta con cheesecake de mora Daliza con cinta azul, fresa y frutos rojos",
      lado: "izquierda",
      encuadre: "50% 50%",
      zoom: "70% 58%",
    },
  ],
  panaderia: "/images/banners/panaderia-surtido-crema.webp",
  pasteleria: "/images/banners/pasteleria-tartaletas-rollos-claro.webp",
  reposteria: "/images/banners/reposteria-tarta-vino.webp",
  celebracion: "/images/banners/celebracion-vino-oro.webp",
  historia: "/images/banners/panaderia-canasta.webp",
  /** Cabecera de /productos según el servicio elegido */
  productosServicio: {
    todos: "/images/banners/hero-tortas-surtido.webp",
    panaderia: "/images/banners/panaderia-lino-flores.webp",
    pasteleria: "/images/banners/hero-cheesecake-mango.webp",
    reposteria: "/images/banners/reposteria-cheesecakes-colores.webp",
  },
  paginas: {
    cursos: "/images/banners/pasteleria-brillos.webp",
    tiendas: "/images/banners/panaderia-bokeh.webp",
    contacto: "/images/banners/panaderia-dorada.webp",
    galeria: "/images/banners/galeria-tartaleta-frutas.webp",
    blog: "/images/banners/reposteria-tarta-vino.webp",
    preguntas: "/images/banners/pasteleria-brillos.webp",
  },
} as const

/**
 * Tortas personalizadas de cumpleaños y celebraciones (no son productos del catálogo).
 * Se muestran en la pasarela 3D de /galeria y en el carrusel del inicio. Para cambiar una foto, reemplaza
 * el archivo en /public/images/galeria/tortas (cuadrado, idealmente 1000×1000) y ajusta sus textos aquí.
 */
export const TORTAS_PERSONALIZADAS: readonly {
  src: string
  alt: string
  nombre: string
  ocasion: string
  descripcion: string
}[] = [
  {
    src: "/images/galeria/tortas/torta-01.webp",
    alt: "Torta personalizada temática de fútbol",
    nombre: "Torta de fútbol",
    ocasion: "Cumpleaños",
    descripcion:
      "Torta temática de fútbol con figuras en papel de azúcar, balones, estrellas doradas y el nombre del cumpleañero. La personalizamos con el equipo, el jugador y la edad que quieras.",
  },
  {
    src: "/images/galeria/tortas/torta-02.webp",
    alt: "Torta personalizada de Snoopy y Charlie Brown",
    nombre: "Torta de Snoopy",
    ocasion: "Cumpleaños infantil",
    descripcion:
      "Snoopy, Charlie Brown y sus amigos en una torta llena de color, con el nombre del cumpleañero. Ideal para fiestas infantiles.",
  },
  {
    src: "/images/galeria/tortas/torta-03.webp",
    alt: "Torta personalizada rosada de Barbie",
    nombre: "Torta de Barbie",
    ocasion: "Cumpleaños",
    descripcion:
      "Torta rosada de dos pisos inspirada en Barbie, con figuras en papel de azúcar, detalles brillantes, el nombre y la edad.",
  },
  {
    src: "/images/galeria/tortas/torta-04.webp",
    alt: "Torta de primera comunión",
    nombre: "Torta de primera comunión",
    ocasion: "Primera comunión",
    descripcion:
      "Torta blanca y dorada para primera comunión, con figuras religiosas y los nombres de los niños. Elegante y llena de significado.",
  },
  {
    src: "/images/galeria/tortas/torta-05.webp",
    alt: "Torta de cumpleaños con estampado de leopardo",
    nombre: "Torta de leopardo",
    ocasion: "Cumpleaños",
    descripcion: "Torta de cumpleaños con estampado de leopardo y un mensaje de felicitación. Un diseño moderno para celebrar con estilo.",
  },
  {
    src: "/images/galeria/tortas/torta-06.webp",
    alt: "Torta de cumpleaños de Snoopy de dos pisos",
    nombre: "Torta de Snoopy de dos pisos",
    ocasion: "Cumpleaños infantil",
    descripcion: "Torta de dos pisos con Snoopy como protagonista, pensada para celebraciones grandes y fotos memorables.",
  },
  {
    src: "/images/galeria/tortas/torta-07.webp",
    alt: "Torta roja de cumpleaños decorada con moños",
    nombre: "Torta roja con moños",
    ocasion: "Cumpleaños",
    descripcion: "Torta roja decorada con moños, un diseño romántico y delicado para un cumpleaños especial.",
  },
  {
    src: "/images/galeria/tortas/torta-08.webp",
    alt: "Torta personalizada de Bluey",
    nombre: "Torta de Bluey",
    ocasion: "Cumpleaños infantil",
    descripcion: "Torta inspirada en Bluey, con los personajes favoritos de los más pequeños, el nombre y la edad del cumpleañero.",
  },
  {
    src: "/images/galeria/tortas/torta-09.webp",
    alt: "Torta de bautizo con ángel",
    nombre: "Torta de bautizo",
    ocasion: "Bautizo",
    descripcion: "Torta de bautizo con ángel y detalles suaves, para celebrar en familia un día muy especial.",
  },
  {
    src: "/images/galeria/tortas/torta-10.webp",
    alt: "Torta de dos pisos de Barbie",
    nombre: "Torta de Barbie de dos pisos",
    ocasion: "Cumpleaños",
    descripcion: "Torta de dos pisos inspirada en Barbie, con figuras, color rosa y el nombre de la cumpleañera.",
  },
  {
    src: "/images/galeria/tortas/torta-11.webp",
    alt: "Torta elegante con rosas rojas y número dorado",
    nombre: "Torta de rosas rojas",
    ocasion: "Celebración",
    descripcion: "Torta elegante con rosas rojas y número dorado, perfecta para aniversarios y celebraciones de adultos.",
  },
  {
    src: "/images/galeria/tortas/torta-12.webp",
    alt: "Torta temática de rancho y caballos",
    nombre: "Torta de rancho vaquero",
    ocasion: "Cumpleaños",
    descripcion: "Torta con cartel personalizado, herraduras, sombrero y botas vaqueras, y una lámina en papel de azúcar de caballo y vaca. Va con el nombre que quieras en el cartel.",
  },
  {
    src: "/images/galeria/tortas/torta-13.webp",
    alt: "Torta rosada de Nezuko de Demon Slayer con árbol de cerezo",
    nombre: "Torta de Nezuko (Demon Slayer)",
    ocasion: "Cumpleaños",
    descripcion: "Torta rosada con árbol de cerezo en chocolate, flores de crema, figura de Nezuko en papel de azúcar y topper de Feliz Cumpleaños con el nombre.",
  },
  {
    src: "/images/galeria/tortas/torta-14.webp",
    alt: "Torta de grado con birrete, diploma y libros",
    nombre: "Torta de graduación",
    ocasion: "Graduación",
    descripcion: "Torta blanca con birrete, diploma, libros, esferas azules, negras y doradas, y hojas de oro. Para celebrar el grado de tu profesional.",
  },
  {
    src: "/images/galeria/tortas/torta-15.webp",
    alt: "Torta personalizada de Pokémon rectangular",
    nombre: "Torta de Pokémon",
    ocasion: "Cumpleaños infantil",
    descripcion: "Torta con Ash, Pikachu y sus amigos Pokémon en papel de azúcar, pokebolas y topper de Feliz Cumpleaños. La armamos con los personajes que prefiera el cumpleañero.",
  },
  {
    src: "/images/galeria/tortas/torta-16.webp",
    alt: "Torta con foto comestible de El Jefe en Pañales",
    nombre: "Torta de El Jefe en Pañales",
    ocasion: "Cumpleaños infantil",
    descripcion: "Torta con la imagen de El Jefe en Pañales en papel de azúcar, moño negro y degradado azul. Se puede hacer con la foto o el personaje que elijas.",
  },
  {
    src: "/images/galeria/tortas/torta-17.webp",
    alt: "Torta con escudo de Atlético Nacional",
    nombre: "Torta de Atlético Nacional",
    ocasion: "Cumpleaños",
    descripcion: "Torta blanca con el escudo del equipo en papel de azúcar, borde y goteo verde. La hacemos con el equipo de tu hincha favorito.",
  },
  {
    src: "/images/galeria/tortas/torta-18.webp",
    alt: "Torta de Spider-Man para bautizo",
    nombre: "Torta de Spider-Man",
    ocasion: "Bautizo",
    descripcion: "Torta roja con telaraña, figuras de Spider-Man y letreros en papel de azúcar, y un topper con el nombre y la ocasión.",
  },
  {
    src: "/images/galeria/tortas/torta-19.webp",
    alt: "Torta de baby shower de Dragon Ball",
    nombre: "Torta de baby shower de Goku",
    ocasion: "Baby shower",
    descripcion: "Torta con Goku bebé, biberón, sonajero y estrellas azules en papel de azúcar, para un baby shower muy original.",
  },
  {
    src: "/images/galeria/tortas/torta-20.webp",
    alt: "Torta personalizada de Teen Titans Go",
    nombre: "Torta de Teen Titans Go!",
    ocasion: "Cumpleaños infantil",
    descripcion: "Torta con la imagen de los Jóvenes Titanes en papel de azúcar, borde amarillo y detalles de colores.",
  },
  {
    src: "/images/galeria/tortas/torta-21.webp",
    alt: "Torta divertida con mensaje Hoy es mi cumple, no me estresen",
    nombre: "Torta con mensaje divertido",
    ocasion: "Cumpleaños",
    descripcion: "Torta con dibujo y frase escritos sobre fondo rosado, bordes morados y confeti de colores. Escribimos el mensaje que quieras.",
  },
  {
    src: "/images/galeria/tortas/torta-22.webp",
    alt: "Torta personalizada de Naruto",
    nombre: "Torta de Naruto",
    ocasion: "Cumpleaños",
    descripcion: "Torta naranja con figuras de Naruto, nubes de Akatsuki y topper de Feliz Cumpleaños en papel de azúcar.",
  },
]

export const MEDIA = {
  /** Fondo de cabecera en /cursos — fotografía de producto (misma línea que el catálogo) */
  heroMarble: "/images/producto-pastel-tiramisu-daliza.png",
  heroIngredientsA: "/images/brand-iconos-pasteleria.png",
  heroIngredientsB: "/images/producto-mousse-fresa-individual-daliza.png",
  heroChefs: "/images/brand-iconos-pasteleria.png",
  hero: "/images/producto-cheesecake-maracuya-daliza.png",
  courses: {
    basico: "/images/producto-pastel-tiramisu-daliza.png",
    avanzado: "/images/producto-torta-mousse-chocolate-daliza.png",
    frances: "/images/producto-cheesecake-maracuya-daliza.png",
  },
  heroCarousel: HERO_CAROUSEL,
  /** Imagen única del hero a pantalla completa (home) */
  heroBannerPrincipal: "/images/hero-banner-principal.png",
  /** Banners por servicio (página productos) */
  servicioBanners: {
    todos: "/images/producto-cheesecake-maracuya-daliza.png",
    panaderia: "/images/producto-brazo-gitano-daliza.png",
    pasteleria: "/images/producto-torta-mousse-chocolate-daliza.png",
    reposteria: "/images/producto-tartas-fruta-daliza.png",
  },
  productos: {
    torta: "/images/producto-torta-mousse-chocolate-daliza.png",
    cupcakes: "/images/producto-mousse-fresa-individual-daliza.png",
    postre: "/images/producto-cheesecake-maracuya-daliza.png",
    galletas: "/images/producto-tartas-fruta-daliza.png",
  },
  /**
   * Home — grid de accesos (misma línea visual que el catálogo).
   * Rutas reutilizan fotos de producto ya usadas en el sitio.
   */
  homeFeature: {
    cursos: "/images/producto-cheesecake-maracuya-daliza.png",
    productos: "/images/producto-pastel-tiramisu-daliza.png",
    galeria: "/images/producto-mousse-frutos-rojos-daliza.png",
    contacto: "/images/producto-mousse-fresa-individual-daliza.png",
  },
} as const
