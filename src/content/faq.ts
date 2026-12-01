export type FaqItem = {
  question: string
  answer: string
}

export const faq = {
  title: 'Preguntas Frecuentes',
  description: 'Resolvemos las dudas más comunes sobre nuestras soluciones de obras civiles, frigoríficos industriales, aislamiento térmico, movimiento de tierras, colector de polvos y climatización industrial.',
  items: [
    {
      question: '¿Qué servicios ofrece Moritt Hermanos?',
      answer:
        'Ofrecemos obras civiles y estructurales, frigoríficos industriales, aislamiento térmico e impermeabilización, movimiento de tierras, colector de polvos industriales, y climatización y refrigeración industrial para la industria alimentaria, logística y manufacturera en Chile.',
    },
    {
      question: '¿En qué zonas de Chile trabaja Moritt Hermanos?',
      answer:
        'Atendemos proyectos en todo Chile, con oficinas comerciales en Providencia (Santiago) y maestranza propia en Curicó.',
    },
    {
      question: '¿Cuánta experiencia tiene la empresa?',
      answer: 'Más de 20 años de trayectoria en construcción e instalaciones industriales en Chile.',
    },
    {
      question: '¿Cómo puedo solicitar una cotización?',
      answer:
        'A través del formulario de contacto en el sitio, por WhatsApp al +56 9 8908 1167, o escribiendo a ventas@moritthermanos.com.',
    },
    {
      question: '¿Moritt Hermanos trabaja con empresas de la industria alimentaria?',
      answer:
        'Sí, especialmente a través de nuestra línea de frigoríficos industriales (cámaras de frío, túneles de congelado, sistemas de refrigeración) y aislamiento térmico.',
    },
    // Obras Civiles y Estructurales
    {
      question: '¿Qué tipo de obras civiles construye Moritt Hermanos?',
      answer:
        'Naves industriales, estructuras de hormigón armado, fundaciones especiales, y construcción de oficinas y plantas industriales.',
    },
    // Frigoríficos Industriales
    {
      question: '¿Qué incluye el servicio de frigoríficos industriales?',
      answer:
        'Diseño, instalación y mantención de cámaras frigoríficas, sistemas de refrigeración automatizados, túneles de congelado y de prefrío, mantención preventiva y correctiva, y optimización energética.',
    },
    // Aislamiento Térmico
    {
      question: '¿Qué tipos de aislamiento térmico ofrecen?',
      answer:
        'Aislamiento de tuberías y ductos, paneles aislantes para muros y cielos, impermeabilización de techos y terrazas con poliurea, protección de fundaciones, recubrimientos industriales y sistemas anticorrosivos, y auditorías energéticas.',
    },
    // Movimiento de Tierras
    {
      question: '¿Qué trabajos de movimiento de tierras realizan?',
      answer:
        'Excavaciones masivas y precisas, nivelación de terrenos, compactación de suelos, drenajes y sistemas de evacuación, y preparación de fundaciones.',
    },
    // Colector de Polvos Industriales
    {
      question: '¿Qué incluye el servicio de colector de polvos industriales?',
      answer:
        'Diseñamos e instalamos sistemas de captación y filtrado de polvo: aspiración en el punto de emisión, filtración con mangas y cartuchos, selección del medio filtrante según el material, recolección y descarga en tolvas, e ingeniería de captación, ductos y ventilación industrial.',
    },
    {
      question: '¿Para qué sirve un sistema de colección de polvos en mi planta?',
      answer:
        'Para mantener ambientes de trabajo seguros, proteger a tu equipo y tu operación, y cumplir la normativa vigente sobre calidad del aire en el lugar de trabajo.',
    },
    // Frío, Refrigeración y Climatización Industrial
    {
      question: '¿Qué soluciones de frío y refrigeración industrial ofrecen?',
      answer:
        'Cámaras frigoríficas de refrigeración y congelación (modulares o a medida), túneles de congelación rápida IQF, sistemas Chiller para agua fría y enfriamiento centralizado, refrigeración de procesos y climatización industrial.',
    },
    {
      question: '¿Qué es la climatización industrial?',
      answer:
        'Son sistemas de control de temperatura y condiciones ambientales para instalaciones productivas, centros de distribución, salas técnicas y áreas de procesamiento.',
    },
    {
      question: '¿Qué incluye la solución integral de frío industrial?',
      answer:
        'Ingeniería, selección de equipos, diseño de sistemas, instalación, automatización, puesta en marcha y mantenimiento. Integramos refrigeración, instrumentación y control para mejorar la eficiencia energética y asegurar un control preciso de la temperatura que requiere cada proceso.',
    },
  ] satisfies FaqItem[],
}
