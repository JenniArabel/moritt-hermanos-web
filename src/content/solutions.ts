// Obras civiles
import solutionObrasCivilesWide from "../assets/images/solution-obras-civiles-wide.webp";
import solutionObrasCivilesWideMobile from "../assets/images/solution-obras-civiles-wide-mobile.webp";
import obrasCiviles1 from "../assets/images/characteristics/obras-civiles-1.webp";
import obrasCiviles2 from "../assets/images/characteristics/obras-civiles-2.webp";
import obrasCiviles3 from "../assets/images/characteristics/obras-civiles-3.webp";
import obrasCiviles7 from "../assets/images/characteristics/obras-civiles-7.webp";
import obrasCiviles10 from "../assets/images/characteristics/obras-civiles-10.webp";
import obrasCiviles33 from "../assets/images/characteristics/obras-civiles-33.webp";
import obrasCiviles31 from "../assets/images/characteristics/obras-civiles-31.webp";
import obrasCiviles27 from "../assets/images/characteristics/obras-civiles-27.webp";
import obrasCiviles60 from "../assets/images/characteristics/obras-civiles-60.webp";

// Frigoríficos
import solutionFrigorificosWide from "../assets/images/solution-frigorificos-wide.webp";
import frigorificos1 from "../assets/images/characteristics/frigorificos-1.webp";
import frigorificos2 from "../assets/images/characteristics/frigorificos-2.webp";
import frigorificos3 from "../assets/images/characteristics/frigorificos-3.webp";
import frigorificos4 from "../assets/images/characteristics/frigorificos-4.webp";
import frigorificos5 from "../assets/images/characteristics/frigorificos-5.webp";

// Aislamiento
import solutionAislamientoWide from "../assets/images/solution-aislamiento-wide.webp";
import solutionAislamientoWideMobile from "../assets/images/solution-aislamiento-wide-mobile.webp";
import aislamiento2 from "../assets/images/characteristics/aislamiento-2.webp";
import aislamiento3 from "../assets/images/characteristics/aislamiento-3.webp";
import aislamiento4 from "../assets/images/characteristics/aislamiento-4.webp";
import aislamiento00 from "../assets/images/characteristics/aislamiento-00.webp";
import aislamiento06 from "../assets/images/characteristics/aislamiento-06.webp";
import aislamiento01 from "../assets/images/characteristics/aislamiento-01.webp";
import aislamiento02 from "../assets/images/characteristics/aislamiento-02.webp";
import aislamiento08 from "../assets/images/characteristics/aislamiento-08.webp";
import aislamiento07 from "../assets/images/characteristics/aislamiento-07.webp";

// Movimiento de tierras
import solutionMovimientoTierrasWide from "../assets/images/solution-movimiento-tierras-wide.webp";
import solutionMovimientoTierrasWideMobile from "../assets/images/solution-movimiento-tierras-wide-mobile.webp";
import movimientoTierras1 from "../assets/images/characteristics/movimiento-tierras-1.webp";
import movimientoTierras2 from "../assets/images/characteristics/movimiento-tierras-2.webp";
import movimientoTierras3 from "../assets/images/characteristics/movimiento-tierras-3.webp";
import movimientoTierras4 from "../assets/images/characteristics/movimiento-tierras-4.webp";
import movimientoTierras6 from "../assets/images/characteristics/movimiento-tierras-6.webp";
import movimientoTierras7 from "../assets/images/characteristics/movimiento-tierras-7.webp";
import movimientoTierras8 from "../assets/images/characteristics/movimiento-tierras-8.webp";
import movimientoTierras9 from "../assets/images/characteristics/movimiento-tierras-09.webp";
import movimientoTierras10 from "../assets/images/characteristics/movimiento-tierras-10.webp";
import movimientoTierras12 from "../assets/images/characteristics/movimiento-tierras-12.webp";

// Climatización
import climatizacion9 from "../assets/images/characteristics/climatizacion-09.webp";
import climatizacion10 from "../assets/images/characteristics/climatizacion-10.webp";
import climatizacion8 from "../assets/images/characteristics/climatizacion-08.webp";
import climatizacion12 from "../assets/images/characteristics/climatizacion-12.webp";
import climatizacion13 from "../assets/images/characteristics/climatizacion-13.webp";
import climatizacion16 from "../assets/images/characteristics/climatizacion-16.webp";

// Colector de polvos
import colectorPolvos1 from "../assets/images/characteristics/colector-polvos-01.webp";
import colectorPolvos3 from "../assets/images/characteristics/colector-polvos-03.webp";
import colectorPolvos4 from "../assets/images/characteristics/colector-polvos-04.webp";
import colectorPolvos5 from "../assets/images/characteristics/colector-polvos-05.webp";
import colectorPolvos6 from "../assets/images/characteristics/colector-polvos-06.webp";
import colectorPolvos7 from "../assets/images/characteristics/colector-polvos-07.webp";
import colectorPolvos9 from "../assets/images/characteristics/colector-polvos-09.webp";
import colectorPolvos10 from "../assets/images/characteristics/colector-polvos-10.webp";

// Obras agroindustriales
import obrasAgro1 from "../assets/images/characteristics/obras-agroindustriales-01.webp";
import obrasAgro3 from "../assets/images/characteristics/obras-agroindustriales-03.webp";
import obrasAgro5 from "../assets/images/characteristics/obras-agroindustriales-05.webp";
import obrasAgro16 from "../assets/images/characteristics/obras-agroindustriales-16.webp";
import obrasAgro36 from "../assets/images/characteristics/obras-agroindustriales-36.webp";
import obrasAgro39 from "../assets/images/characteristics/obras-agroindustriales-39.webp";
import obrasAgro41 from "../assets/images/characteristics/obras-agroindustriales-41.webp";
import obrasAgro45 from "../assets/images/characteristics/obras-agroindustriales-45.webp";

// Separador
import separadorPurines1 from "../assets/images/characteristics/separador-purines-01.webp";
import separadorPurines2 from "../assets/images/characteristics/separador-purines-02.webp";
import separadorPurines3 from "../assets/images/characteristics/separador-purines-03.webp";
import separadorPurines4 from "../assets/images/characteristics/separador-purines-04.webp";
import separadorPurines5 from "../assets/images/characteristics/separador-purines-05.webp";
import separadorPurines6 from "../assets/images/characteristics/separador-purines-06.webp";
import separadorPurines7 from "../assets/images/characteristics/separador-purines-07.webp";

export type SolutionType = {
  title: string;
  description?: string;
};

export type Solution = {
  slug: string;
  title: string;
  subtitle?: string;
  shortSummary: string;
  summary: string;
  wideImage: string;
  wideImageMobile?: string;
  gallery?: string[];
  characteristics: SolutionType[];
  ctaTitle: string;
  ctaText: string;
};

export const solutions: Solution[] = [
  {
    slug: "obras-agroindustriales",
    title: "Obras AgroIndustriales",
    shortSummary:
      "Cubas y estanques para la industria vitivinícola y agroalimentaria, con las obras civiles y estructuras de apoyo.",
    summary:
      "Cubas y estanques para la industria vitivinícola y agroalimentaria, con las obras civiles y estructuras de apoyo.",
    wideImage: obrasAgro16,
    gallery: [
      obrasAgro16,
      obrasAgro1,
      obrasAgro3,
      obrasAgro5,
      obrasAgro36,
      obrasAgro39,
      obrasAgro41,
      obrasAgro45,
    ],
    characteristics: [
      { title: "Cubas y estanques de acero inoxidable" },
      { title: "Fundaciones y losas para cubas y estanques" },
      { title: "Estructuras de soporte, pasarelas y escaleras" },
      { title: "Piping sanitario y conexiones de proceso" },
      { title: "Montaje, ampliación y mantención en bodegas y plantas" },
    ],
    ctaTitle: "¿Necesitas ampliar tu capacidad de cubas o estanques?",
    ctaText:
      "Diseñamos y montamos la solución completa, desde las fundaciones hasta la puesta en marcha, adaptada a tu bodega o planta.",
  },
  {
    slug: "obras-civiles-y-estructurales",
    title: "Obras Civiles y Estructurales",
    shortSummary:
      "Construcción integral de infraestructura industrial y comercial con los más altos estándares de calidad.",
    summary:
      "Construcción integral de infraestructura industrial y comercial con los más altos estándares de calidad.",
    wideImage: solutionObrasCivilesWide,
    wideImageMobile: solutionObrasCivilesWideMobile,
    gallery: [
      obrasCiviles3,
      obrasCiviles27,
      obrasCiviles60,
      obrasCiviles10,
      obrasCiviles33,
      obrasCiviles31,
      obrasCiviles7,
      obrasCiviles1,
      obrasCiviles2,
    ],
    characteristics: [
      { title: "Construcción de naves industriales" },
      { title: "Estructuras de hormigón armado" },
      { title: "Fundaciones especiales" },
      { title: "Construcción de oficinas y plantas industriales" },
    ],
    ctaTitle: "¿Listo para construir tu próximo proyecto?",
    ctaText:
      "Nuestro equipo de ingenieros analizará tu proyecto y diseñará la solución constructiva perfecta para tu industria.",
  },
  {
    slug: "frigorificos-industriales",
    title: "Frigoríficos Industriales",
    shortSummary:
      "Diseño, instalación y mantención de sistemas de refrigeración para la industria alimentaria y logística.",
    summary:
      "Diseño, instalación y mantención de sistemas de refrigeración para la industria alimentaria y logística.",
    wideImage: frigorificos2,
    gallery: [
      solutionFrigorificosWide,
      frigorificos1,
      frigorificos3,
      frigorificos2,
      frigorificos4,
      frigorificos5,
    ],
    characteristics: [
      { title: "Cámaras frigoríficas industriales" },
      { title: "Sistemas de refrigeración automatizados" },
      { title: "Túneles de congelado y de prefrío" },
      { title: "Mantención preventiva y correctiva" },
      { title: "Optimización energética" },
    ],
    ctaTitle: "¿Necesitas una solución de refrigeración industrial?",
    ctaText:
      "Diseñamos e instalamos sistemas frigoríficos a medida para tu operación alimentaria o logística.",
  },
  {
    slug: "aislamiento-termico",
    title: "Aislamiento Térmico",
    shortSummary:
      "Soluciones de aislamiento térmico para optimizar la eficiencia energética y control de temperatura.",
    summary:
      "Soluciones de aislamiento térmico para optimizar la eficiencia energética y control de temperatura.",
    wideImage: solutionAislamientoWide,
    wideImageMobile: solutionAislamientoWideMobile,
    gallery: [
      solutionAislamientoWide,
      aislamiento2,
      aislamiento3,
      aislamiento4,
      aislamiento00,
      aislamiento06,
      aislamiento01,
      aislamiento02,
      aislamiento08,
      aislamiento07,
    ],
    characteristics: [
      { title: "Aislamiento de tuberías y ductos" },
      { title: "Paneles aislantes para muros y cielos" },
      { title: "Impermeabilización de techos y terrazas con Poliurea" },
      { title: "Protección de fundaciones" },
      { title: "Recubrimientos industriales y sistemas anticorrosivos" },
      { title: "Materiales de alta eficiencia" },
      { title: "Auditorías energéticas" },
    ],
    ctaTitle: "Optimiza la eficiencia energética de tu planta",
    ctaText:
      "Implementamos soluciones de aislamiento térmico que reducen costos y mejoran el control de temperatura.",
  },
  {
    slug: "movimiento-de-tierras",
    title: "Movimiento de Tierras",
    shortSummary:
      "Soluciones especializadas de excavación, nivelación y preparación de terrenos para construcción.",
    summary:
      "Soluciones especializadas de excavación, nivelación y preparación de terrenos para construcción.",
    wideImage: solutionMovimientoTierrasWide,
    wideImageMobile: solutionMovimientoTierrasWideMobile,
    gallery: [
      movimientoTierras4,
      movimientoTierras1,
      movimientoTierras2,
      movimientoTierras7,
      movimientoTierras8,
      movimientoTierras3,
      movimientoTierras9,
      movimientoTierras10,
      movimientoTierras12,
    ],
    characteristics: [
      { title: "Excavaciones masivas y precisas" },
      { title: "Nivelación de terrenos" },
      { title: "Compactación de suelos" },
      { title: "Drenajes y sistemas de evacuación" },
      { title: "Preparación de fundaciones" },
    ],
    ctaTitle: "¿Necesitas preparar el terreno de tu proyecto?",
    ctaText:
      "Contamos con la maquinaria y experiencia para dejar tu terreno listo para construir.",
  },
  {
    slug: "colector-de-polvos-industriales",
    title: "Colector de Polvos Industriales",
    shortSummary:
      "Sistemas de captación y filtrado de polvo para mantener ambientes de trabajo seguros y cumplir la normativa.",
    summary:
      "Sistemas de captación y filtrado de polvo para mantener ambientes de trabajo seguros y cumplir la normativa.",
    wideImage: colectorPolvos4,
    gallery: [
      colectorPolvos4,
      colectorPolvos1,
      colectorPolvos5,
      colectorPolvos6,
      colectorPolvos7,
      colectorPolvos9,
      colectorPolvos10,
      colectorPolvos3,
    ],
    characteristics: [
      { title: "Captación y aspiración en el punto de emisión" },
      { title: "Filtración con mangas y cartuchos" },
      { title: "Selección de medios filtrantes según el material" },
      { title: "Recolección y descarga del material en tolvas" },
      { title: "Ingeniería de captación, ductos y ventilación industrial" },
    ],
    ctaTitle: "¿Necesitas controlar el polvo en tu planta?",
    ctaText:
      "Diseñamos e instalamos sistemas de colección de polvos a medida para proteger a tu equipo y tu operación.",
  },
  {
    slug: "climatizacion-industrial",
    title: "Frío, Refrigeración y Climatización Industrial",
    shortSummary:
      "Generación, transferencia y control de frío para mantener temperaturas controladas en espacios, productos y procesos industriales.",
    summary:
      "Generación, transferencia y control de frío para mantener temperaturas controladas en espacios, productos y procesos industriales.",
    wideImage: climatizacion9,
    gallery: [
      climatizacion9,
      climatizacion10,
      climatizacion8,
      climatizacion12,
      climatizacion13,
      climatizacion16,
      movimientoTierras6,
    ],
    characteristics: [
      { title: "Cámaras de refrigeración y congelación" },
      { title: "Túneles de congelación rápida" },
      { title: "Sistemas Chiller para agua fría y enfriamiento centralizado" },
      { title: "Refrigeración de procesos industriales" },
      {
        title:
          "Climatización de plantas, centros de distribución y salas técnicas",
      },
    ],
    ctaTitle: "¿Necesitas controlar la temperatura de tu proceso?",
    ctaText:
      "Desarrollamos soluciones de frío y refrigeración industrial, desde la ingeniería hasta la puesta en marcha y el mantenimiento.",
  },
  {
    slug: "separador-de-purines",
    title: "Separador de Sólidos y Líquidos",
    subtitle: "En la industria porcina y ganadera",
    shortSummary:
      "Separación sólido-líquido de purines y aguas residuales zootécnicas para reutilizar el agua, aprovechar el sólido y reducir la carga de nitrógeno.",
    summary:
      "Separador de sólidos y líquidos en la industria porcina y ganadera: separación sólido-líquido de purines y aguas residuales zootécnicas para reutilizar el agua, aprovechar el sólido y reducir la carga de nitrógeno.",
    wideImage: separadorPurines1,
    gallery: [
      separadorPurines1,
      separadorPurines2,
      separadorPurines3,
      separadorPurines4,
      separadorPurines5,
      separadorPurines6,
      separadorPurines7,
    ],
    characteristics: [
      { title: "Separación sólido-líquido de aguas residuales" },
      { title: "Separador de purines" },
      { title: "Distintos sistemas según el destino final de los sólidos y líquidos" },
      { title: "Fertirrigación" },
      { title: "Inodoro" },
      { title: "Biogas" },
      { title: "Cama de estiércol" },
    ],
    ctaTitle: "¿Necesitas tratar los purines?",
    ctaText:
      "Te asesoramos en la selección e instalación del separador adecuado para tu operación, con una solución simple, fiable y económica.",
  },
];

export function getSolutionBySlug(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
}
