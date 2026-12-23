export default {
  global: {
    Name: 'Confiabilidad y organización archivística del expediente judicial',
    Description:
      'Este componente enseña a diagnosticar la confiabilidad de un expediente y a justificar la ubicación de sus piezas. El aprendiz contrasta soportes, índices y registros, aplica instrumentos archivísticos, registra controles pendientes y revisa de forma crítica lo que sugiere la inteligencia artificial',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.jpg',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/Icon_01.png',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/Icon_02.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'El reto integrador: el expediente EJ-047 bajo revisión',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'El método de razonamiento del componente',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Roles y responsabilidades en la revisión',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Cómo leer una fuente normativa',
            hash: 't_1_3',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Diagnóstico de confiabilidad documental',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo:
              'Contextualización: EJ-047 y la pregunta por la confiabilidad',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Obligaciones y función archivística',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Trazabilidad e integridad documental',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Ruta de verificación y regularización',
            hash: 't_2_4',
          },
          {
            numero: '2.5',
            titulo: 'Evidencia digital y verificación humana',
            hash: 't_2_5',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Organización archivística de expedientes',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo:
              'Contextualización: EJ-047 y la pregunta por la organización',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Procedencia, función y CCD',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'TRD, TVD y valoración documental',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Organización y trazabilidad del expediente',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo: 'IA de apoyo y verificación humana en la organización',
            hash: 't_3_5',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Autenticidad',
      significado:
        'cualidad de un documento que puede demostrarse que es lo que dice ser.',
    },
    {
      termino: 'CCD',
      significado:
        'cuadro de clasificación documental: estructura que organiza series y subseries según las funciones de la entidad.',
    },
    {
      termino: 'Cotejo',
      significado:
        'comparación de un dato o documento con otra fuente para confirmarlo.',
    },
    {
      termino: 'Disposición final',
      significado:
        'decisión aplicada al agotarse la retención: conservar, seleccionar o eliminar.',
    },
    {
      termino: 'Expediente',
      significado:
        'conjunto organizado de documentos de un mismo trámite, conservados juntos y en su orden.',
    },
    {
      termino: 'Hallazgo',
      significado:
        'hecho comprobado con soporte directo, descrito sin interpretaciones.',
    },
    {
      termino: 'Hoja de control',
      significado:
        'registro de cada pieza con su estado, ubicación provisional y pendientes.',
    },
    {
      termino: 'Huella digital',
      significado:
        'cadena calculada del contenido de un archivo que cambia si el archivo cambia.',
    },
    {
      termino: 'Integridad',
      significado:
        'condición de un documento completo y sin alteraciones no justificadas.',
    },
    {
      termino: 'Orden original',
      significado:
        'secuencia en que se gestionaron los documentos de un trámite.',
    },
    {
      termino: 'Procedencia',
      significado:
        'origen de los documentos: unidad que los produjo o recibió.',
    },
    {
      termino: 'Trazabilidad',
      significado:
        'capacidad de reconstruir con registros qué ocurrió con un documento.',
    },
    {
      termino: 'TRD',
      significado:
        'tabla de retención documental: asigna tiempos de permanencia y disposición final a cada serie.',
    },
    {
      termino: 'TVD',
      significado:
        'tabla de valoración documental: se aplica a documentos acumulados sin TRD.',
    },
    {
      termino: 'Unidad',
      significado:
        'condición de un documento relacionado con el conjunto de su trámite.',
    },
  ],
  referencias: [
    {
      referencia:
        'Archivo General de la Nación. (2024). <em>Acuerdo 001 de 2024, por el cual se establece el Acuerdo Único de la Función Archivística</em> (Diario Oficial n.º 52.723).',
      link: 'https://normativa.archivogeneral.gov.co/acuerdo-no-001-del-2024/',
    },
    {
      referencia:
        'Congreso de Colombia. (1999). <em>Ley 527 de 1999, por medio de la cual se define y reglamenta el acceso y uso de los mensajes de datos, del comercio electrónico y de las firmas digitales</em>.',
      link:
        'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=4276',
    },
    {
      referencia:
        'Congreso de Colombia. (2000). <em>Ley 594 de 2000, por medio de la cual se dicta la Ley General de Archivos</em>.',
      link: 'https://normativa.archivogeneral.gov.co/ley-594-de-2000/',
    },
    {
      referencia:
        'Consejo Superior de la Judicatura. (2019). <em>Instructivo de aplicación de TRD y organización de archivos</em> (I-AGD-01, versión 01). Centro de Documentación Judicial.',
      link:
        'https://www.ramajudicial.gov.co/documents/8957139/23136201/I-AGD-01%2BInstructivo%2Baplicacion%2BTRD%2Borganizacion%2Barchivos.pdf/9ddc61c6-6539-4559-bca8-d69996c50ea6',
    },
    {
      referencia:
        'Consejo Superior de la Judicatura. (2021). <em>Protocolo para la gestión de documentos electrónicos, digitalización y conformación del expediente</em> (versión 02).',
      link:
        'https://www.ramajudicial.gov.co/web/centro-de-documentacion-judicial/gestion-de-documentos-electronicos',
    },
    {
      referencia:
        'Consejo Superior de la Judicatura. (2024). <em>Acuerdo PCSJA24-12243, por el cual se adoptan lineamientos para el uso de la inteligencia artificial en la Rama Judicial</em>.',
      link: 'https://actosadministrativos.ramajudicial.gov.co',
    },
    {
      referencia:
        'Consejo Superior de la Judicatura. (2025). <em>Acuerdo PCSJA25-12273 de 2025</em>.',
      link:
        'https://actosadministrativos.ramajudicial.gov.co/GetFile.ashx?url=~%2FApp_Data%2FUpload%2F12273.pdf',
    },
    {
      referencia:
        'Consejo Superior de la Judicatura. (2025). <em>Acuerdo PCSJA25-12276, por el cual se aclaran los acuerdos PCSJA25-12273, PCSJA25-12274 y PCSJA25-12275 de 2025</em>.',
      link: 'https://actosadministrativos.ramajudicial.gov.co',
    },
    {
      referencia:
        'Corte Constitucional de Colombia. (2024). <em>Sentencia T-323 de 2024</em> (M. P. Juan Carlos Cortés González).',
      link:
        'https://www.corteconstitucional.gov.co/relatoria/2024/T-323-24.htm',
    },
    {
      referencia:
        'Magesh, V., Surani, F., Dahl, M., Suzgun, M., Manning, C. D. y Ho, D. E. (2025). Hallucination-free? Assessing the reliability of leading AI legal research tools. <em>Journal of Empirical Legal Studies, 22</em>(2), 216-242.',
      link: 'https://doi.org/10.1111/jels.12413',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional 06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Ana Catalina Córdoba',
          cargo: 'Evaluadora instruccional',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Paola Alexandra Moya',
          cargo: 'Evaluadora instruccional',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Yerson Fabian Zarate Saavedra',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Daniel Ricardo Mutis Gómez',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Zuleidy María Ruiz Torres',
          cargo: 'Guionista',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Alejandro Delgado Acosta',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Jose Eduardo Solano Rivero',
          cargo: 'Animador y productor multimedia',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Carlos Eduardo Garavito Parada',
          cargo: 'Animador y productor multimedia',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'María Carolina Tamayo López',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramos',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Daniel Ricardo Mutis Gómez',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
