<template lang="pug">
  .curso-main-container.pb-3.expediente
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-botones(data-aos="fade-up")
        .titulo-principal__numero
          span 3
        h1 Organización archivística de expedientes

      .row.align-items-center.bg-right.shadow.mb-5.mx-0(data-aos="fade")
        .col-lg-7.p-4.p-lg-5
          .row.align-items-center.g-3
            .col-auto.d-none.d-md-block
              img.icono-tema(src="@/assets/curso/temas/t3/01.svg" alt="")
            .col
              p.mb-0 Este capítulo aborda la organización archivística del expediente EJ-047, desde la procedencia y la clasificación de las piezas hasta el uso verificable de la inteligencia artificial.
        .col-9.col-md-6.col-lg-5.mx-auto.align-self-end
          figure
            img.ilustracion-banner.mx-auto(src="@/assets/curso/temas/t3/02.svg" alt="")

      Separador
      .titulo-segundo.color-acento-botones(id="t_3_1" data-aos="fade-left")
        h2 3.1 Contextualización: EJ-047 y la pregunta por la organización

      .row.g-4.justify-content-center.mb-4.flex-lg-row-reverse(data-aos="fade")
        .d-flex.flex-column.col-lg-9
          p Con el diagnóstico hecho, el despacho debe decidir qué hacer con lo encontrado. Al revisar la bandeja de trámite aparecen, además de las versiones contradictorias y del anexo omitido del índice, registros de procedencia por comprobar y piezas de otros trámites cuya relación con EJ-047 no está clara. La tentación es acomodarlas donde parezca que encajan.
          .p-4.mb-4.fondo-rosa.rounded-3
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/t2/03.svg" alt="")
              .col
                p Un especialista procede de otro modo. Antes de mover una pieza se pregunta de dónde viene, qué función la produjo y qué instrumento aprobado respalda su ubicación. Si alguna de esas respuestas falta, la pieza se ubica de manera provisional y el pendiente se registra. Esta parte del componente enseña a responder esas preguntas con los instrumentos archivísticos (CCD, TRD y TVD) y con los instructivos de la Rama Judicial.
        .col-9.col-md-6.col-lg-3
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t3/03.png" alt="")

      p(data-aos="fade") La siguiente figura presenta la secuencia de control que se aplica antes de ubicar una pieza.
      figure.mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones
          strong= 'Figura 5. '
          | Secuencia de control antes de ubicar una pieza
        .fondo-claro.p-2.p-md-5.overflow-auto(tabindex="0" role="region" aria-label="Secuencia de control antes de ubicar una pieza")
          picture.d-block
            source(media="(max-width: 1199.98px)" srcset="@/assets/curso/temas/t3/04A.svg")
            img.diagrama.mx-auto(src="@/assets/curso/temas/t3/04.svg" alt="Diagrama de flujo con cinco controles previos a la ubicación de una pieza documental. Se identifica quién la produjo o recibió y con qué función, se determina el instrumento archivístico aplicable, se contrasta su contenido con la pieza y se registran la ubicación y los asuntos pendientes.")

      .p-4.mb-4.fondo-azul.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Reflexione
            p Una pieza encontrada junto a EJ-047 con un nombre parecido, ¿pertenece por eso al expediente? ¿Qué otro dato la vincularía con certeza?

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Qué debe quedar resuelto y qué puede quedar pendiente

      .row.align-items-center.g-3.mb-4(data-aos="fade")
        .col-auto.d-none.d-md-block
          img.icono-lectura(src="@/assets/curso/temas/t3/05.svg" alt="")
        .col
          p Organizar un expediente en tránsito no exige resolverlo todo de inmediato. Exige distinguir tres categorías: lo que se puede ubicar con certeza (porque la procedencia y la función están acreditadas), lo que se ubica de manera provisional (porque falta una constancia) y lo que queda sin ubicar (porque no se puede identificar). Cada categoría tiene un registro distinto y un responsable distinto.
          p.mb-0 La siguiente tabla resume las tres categorías, con su condición, su registro y quién decide.

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-16")
          strong= 'Tabla 16. '
          | Tres estados de una pieza en organización
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-16")
          table(aria-labelledby="tabla-16")
            thead
              tr
                th(scope="col") Categoría
                th(scope="col") Condición
                th(scope="col") Registro
                th(scope="col") Quién decide
            tbody
              tr
                td Ubicada
                td Procedencia, función e instrumento acreditados
                td Índice actualizado con constancia
                td El servidor responsable del expediente
              tr
                td Provisional
                td Falta una constancia o un instrumento vigente
                td Hoja de control con pendiente
                td El responsable, con la constancia
              tr
                td Sin identificar
                td No se puede establecer procedencia
                td Hoja de control; sobre rotulado
                td Quien tenga competencia sobre la depuración

      Separador
      .titulo-segundo.color-acento-botones(id="t_3_2" data-aos="fade-left")
        h2 3.2 Procedencia, función y CCD

      .row.align-items-center.bg-right.shadow.mb-5.mx-0(data-aos="fade")
        .col-lg-7.p-4.p-lg-5
          .row.align-items-center.g-3
            .col-auto.d-none.d-md-block
              img.icono-tema(src="@/assets/curso/temas/t3/06.svg" alt="")
            .col
              p.mb-0
                strong.me-1 Situación de apertura.
                | En la bandeja hay un memorial sin folio. Su encabezado menciona un proceso, pero el nombre del archivo remite a otro. La decisión de dónde ubicarlo depende de determinar su procedencia y la función a la que sirve.
        .col-9.col-md-6.col-lg-5.mx-auto.align-self-end
          figure
            img.ilustracion-banner.mx-auto(src="@/assets/curso/temas/t3/07.svg" alt="")

      .franja.franja-gris
        h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
          img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
          span Procedencia y orden original

        p.mb-5(data-aos="fade") La organización de los documentos se apoya en dos principios, que el #[a(href="https://normativa.archivogeneral.gov.co/wp-content/uploads/2024/04/2024-02_29_AcuerdoAGN-FIRMADO.pdf" target="_blank" rel="noopener noreferrer") Acuerdo 001 de 2024] incorpora entre sus criterios de organización (procedencia en el numeral 4.3.1.2 y orden original en el 4.3.1.3):
        .row.g-4.mb-5(data-aos="fade")
          .col-md-6

            .tarjeta.tarjeta--blanca.overflow-hidden.shadow-sm.text-center.h-100
              img(src="@/assets/curso/temas/t3/08.png" alt="")
              .p-4
                h4 Procedencia
                p.mb-0 Los documentos se organizan según la entidad y la unidad que los produjo o recibió, sin mezclarlos con los de otras.
          .col-md-6

            .tarjeta.tarjeta--blanca.overflow-hidden.shadow-sm.text-center.h-100
              img(src="@/assets/curso/temas/t3/09.png" alt="")
              .p-4
                h4 Orden original
                p.mb-0 Se conserva la secuencia en que se gestionaron los documentos de un trámite.
        p(data-aos="fade") En términos prácticos, una pieza pertenece al expediente del trámite del que hizo parte, y se ubica en la posición que ocupaba en la secuencia del trámite, aunque otra ordenación parezca más lógica.

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Fondo, sección, serie, subserie y tipo documental

      p(data-aos="fade") El cuadro de clasificación documental (CCD) es el instrumento que refleja la estructura de la entidad y sus funciones, y organiza los documentos en los niveles que se describen a continuación:
      .row.align-items-center.mb-4(data-aos="fade")
        .col-lg-9
          AcordionA(tipo="a" clase-tarjeta="tarjeta")
            div(titulo="Fondo")
              p.mb-0 Todo el conjunto documental de la entidad.
            div(titulo="Sección")
              p.mb-0 Una división de la entidad.
            div(titulo="Serie")
              p.mb-0 Conjunto de documentos que resultan de una misma función.
            div(titulo="Subserie")
              p.mb-0 División de la serie por un criterio más específico.
            div(titulo="Tipo documental")
              p.mb-0 Unidad mínima, es decir, la clase de documento (demanda, auto, memorial o acta).
        .col-lg-3.d-none.d-lg-block
          img(src="@/assets/curso/temas/t3/10.png" alt="")

      .row.align-items-center.g-3.mb-4(data-aos="fade")
        .col-auto.d-none.d-md-block
          img.icono-lectura(src="@/assets/curso/temas/t3/11.svg" alt="")
        .col
          p El Acuerdo 001 de 2024 contiene el instructivo y formato del CCD en su Anexo 5 y trata la clasificación en el numeral 4.3.1.4.
          p.mb-0 La siguiente figura representa los niveles de clasificación documental.

      figure.mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones
          strong= 'Figura 6. '
          | Niveles de clasificación documental
        .fondo-claro.p-2.p-md-5.overflow-auto(tabindex="0" role="region" aria-label="Niveles de clasificación documental")
          picture.d-block
            source(media="(max-width: 1199.98px)" srcset="@/assets/curso/temas/t3/12A.svg")
            img.diagrama.mx-auto(src="@/assets/curso/temas/t3/12.svg" alt="Esquema jerárquico de clasificación documental. El fondo reúne los documentos de la entidad. La sección corresponde a una división de su estructura. La serie agrupa documentos de una misma función y la subserie los distingue por trámite. El tipo documental identifica la clase de documento, como demanda, auto o memorial.")

      .p-4.mb-4.fondo-azul.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Tener en cuenta
            p En la Rama Judicial, la TRD de cada despacho es publicada por la entidad. En este componente, cualquier serie, subserie o código que se menciona es ilustrativo y ficticio. La clasificación real se hace con el instrumento aprobado de cada despacho.

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Seis preguntas antes de clasificar

      p(data-aos="fade") Para clasificar una pieza sin depender del nombre del archivo, se responden seis preguntas, en este orden (propuesta de este material):
      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-17")
          strong= 'Tabla 17. '
          | Seis preguntas de clasificación
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-17")
          table(aria-labelledby="tabla-17")
            thead
              tr
                th(scope="col") Pregunta
                th(scope="col") Qué se mira
                th(scope="col") Ejemplo con la pieza sin folio
            tbody
              tr
                td 1. ¿Quién la produjo o recibió?
                td Remitente, firmante, sello de recibido
                td Memorial presentado por una parte
              tr
                td 2. ¿En qué trámite se produjo?
                td Radicación, partes, asunto
                td La radicación del encabezado remite a EJ-047
              tr
                td 3. ¿Qué función cumple?
                td Función del despacho que la produjo o recibió
                td Actuación dentro de un proceso en curso
              tr
                td 4. ¿Qué serie o subserie aplica?
                td CCD o TRD aprobada
                td La del proceso correspondiente (ficticia en este ejemplo)
              tr
                td 5. ¿Qué tipo documental es?
                td Naturaleza del documento
                td Memorial
              tr
                td 6. ¿Hay evidencia que contradiga lo anterior?
                td Nombre del archivo, fechas, otros registros
                td El nombre del archivo remite a otro proceso: se registra la discrepancia

      .row.align-items-center.g-3.mb-4(data-aos="fade")
        .col-auto.d-none.d-md-block
          img.icono-lectura(src="@/assets/curso/temas/t3/13.svg" alt="")
        .col
          p.mb-0 #[strong Razonamiento modelado.] Cuando el encabezado y el nombre del archivo apuntan a procesos distintos, el contenido y los registros de radicación pesan más que el nombre, que cualquiera pudo escribir al guardar. Aun así, la discrepancia se anota, porque si la radicación del encabezado es un error de digitación, la pieza pertenece a otro expediente.

      .p-4.mb-4.fondo-rosa.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Error frecuente
            p #[strong Error:] clasificar por el nombre del archivo o por la carpeta donde apareció. Consecuencia: una pieza se integra a un expediente que no es el suyo. Detección: contrastar radicación, partes y función. Prevención: responder las seis preguntas y dejar constancia de cada respuesta.

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Aplicación: un oficio que menciona dos procesos

      .row.g-4.justify-content-center.mb-4(data-aos="fade")
        .d-flex.flex-column.col-lg-9
          p Llega al despacho un oficio de otra entidad que se refiere a dos procesos, uno de los cuales es EJ-047. La tentación es sacar una copia para cada expediente; la regla es clasificar según el trámite al que responde o del que se origina, y dejar en el otro una referencia cruzada. El oficio original se conserva donde produjo efectos; en el segundo expediente se coloca la anotación que remite a él, de modo que quien consulte uno sepa que existe documentación relevante en el otro.
          .p-4.mb-4.fondo-azul.aviso
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
              .col
                h4 Ejemplo
                p #[strong Contraejemplo]. Un servidor guarda el oficio en la carpeta de oficios recibidos de todo el despacho, por tema. Se pierde el vínculo con los dos trámites, pues ninguno de los dos expedientes deja constancia de que el oficio exista, y la unidad de cada uno queda incompleta.
          p La unidad productora (oficina o despacho que genera o recibe el documento en ejercicio de su función) no coincide siempre con la persona que lo digita. Si el memorial lo recibió la secretaría pero lo produjo una parte, la procedencia del documento es la parte, y su recepción es un acto del despacho. Por eso en una pieza conviven dos preguntas: quién la produjo y quién la recibió.
        .col-9.col-md-6.col-lg-3
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t3/14.png" alt="")

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Clasificación, ordenación y descripción

      .row.align-items-center.g-3.mb-4.flex-row-reverse(data-aos="fade")
        .col-auto.d-none.d-md-block
          img.icono-lectura(src="@/assets/curso/temas/t3/15.svg" alt="")
        .col
          p El Acuerdo 001 de 2024 distingue tres operaciones sucesivas sobre los documentos. La clasificación (numeral 4.3.1.4) los asigna a la estructura del CCD; la ordenación (numeral 4.3.1.5) fija su secuencia dentro de la unidad, y en un expediente sigue el orden en que se desarrolló el trámite; la descripción (numeral 4.3.1.6) los hace recuperables mediante datos como productor, serie, fechas extremas y contenido. Si una operación falla, las siguientes heredan el error, de modo que una pieza mal clasificada se ordena en el expediente equivocado y se describe con datos que no le corresponden.
          p.mb-0 La siguiente tabla sintetiza las tres operaciones y la falla típica de cada una en EJ-047.

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-18")
          strong= 'Tabla 18. '
          | Tres operaciones y sus fallas
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-18")
          table(aria-labelledby="tabla-18")
            thead
              tr
                th(scope="col") Operación
                th(scope="col") Pregunta que responde
                th(scope="col") Falla típica en EJ-047
            tbody
              tr
                td Clasificación
                td ¿A qué serie y subserie pertenece?
                td Pieza de otro trámite ubicada por cercanía
              tr
                td Ordenación
                td ¿En qué posición del trámite va?
                td Versión B colocada después de la providencia sin que ese fuera el orden real
              tr
                td Descripción
                td ¿Con qué datos se recupera?
                td Anexo omitido del índice y, por tanto, no recuperable

      p(data-aos="fade") #[strong Práctica y transferencia.] El aprendiz clasifica tres piezas de la bandeja (un memorial, un oficio de otra entidad que menciona dos procesos y un acta sin radicación) y señala cuál queda pendiente. Transfiere el método a un oficio dirigido al despacho pero que trata de un asunto administrativo. ¿Pertenece a un expediente judicial o a otra serie?

      Separador
      .titulo-segundo.color-acento-botones(id="t_3_3" data-aos="fade-left")
        h2 3.3 TRD, TVD y valoración documental

      .row.align-items-center.bg-right.shadow.mb-5.mx-0(data-aos="fade")
        .col-lg-7.p-4.p-lg-5
          .row.align-items-center.g-3
            .col-auto.d-none.d-md-block
              img.icono-tema(src="@/assets/curso/temas/t3/16.svg" alt="")
            .col
              p.mb-0
                strong.me-1 Situación de apertura.
                | Aparece un conjunto de documentos de 2009 relacionado con EJ-047 y el despacho cuenta hoy con una TRD aprobada en 2022. La pregunta es cuál instrumento se aplica a cada conjunto y cómo se verifica antes de proponer una disposición.
        .col-9.col-md-6.col-lg-5.mx-auto.align-self-end
          figure
            img.ilustracion-banner.mx-auto(src="@/assets/curso/temas/t3/17.svg" alt="")

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Para qué sirve cada instrumento

      .row.g-4.justify-content-center.mb-4(data-aos="fade")
        .d-flex.flex-column.col-lg-9
          p La tabla de retención documental (TRD) es el listado de series y subseries con sus tipos documentales y los tiempos de permanencia en cada fase del archivo y la disposición final. Se elabora para la documentación que la entidad produce hoy y está prevista en el artículo 24 de la Ley 594 de 2000, que obliga a las entidades estatales a elaborar y adoptar las suyas. La tabla de valoración documental (TVD) se aplica a los documentos acumulados de periodos en que la entidad no tuvo TRD y busca valorarlos para decidir su conservación o eliminación. El Acuerdo 001 de 2024 las trata en sus Anexos 6 y 7, y en el numeral 5.1.1.1 diferencia cuándo corresponde una y cuándo la otra.
          .p-4.mb-4.fondo-gris.rounded-3
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/t3/18.svg" alt="")
              .col
                p La #[strong retención] es el tiempo que los documentos deben permanecer en el archivo de gestión y en el central; la disposición final es la decisión que se aplica al agotarse esa retención: conservación total, selección o eliminación. La Ley 594 reconoce tres fases del archivo según el ciclo vital: de gestión, central e histórico (artículo 23).
        .col-9.col-md-6.col-lg-3
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t3/19.png" alt="")

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Vigencia y aprobación: verificar antes de aplicar

      .row.align-items-center.g-3.mb-4(data-aos="fade")
        .col-auto.d-none.d-md-block
          img.icono-lectura(src="@/assets/curso/temas/t3/20.svg" alt="")
        .col
          p Un instrumento solo respalda una decisión si es el aprobado y vigente para el productor y el periodo del documento. El Acuerdo 001 de 2024 describe un recorrido para que un instrumento exista: elaboración con el CCD, aprobación mediante acta del Comité Institucional de Gestión y Desempeño, convalidación, inscripción en el Registro Único de Series Documentales (RUSD) con certificado, publicación y registro de cambios cuando se actualiza.
          p.mb-0 La siguiente figura resume el recorrido de un instrumento archivístico.

      figure.mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones
          strong= 'Figura 7. '
          | Recorrido de un instrumento archivístico
        .fondo-claro.p-2.p-md-5.overflow-auto(tabindex="0" role="region" aria-label="Recorrido de un instrumento archivístico")
          picture.d-block
            source(media="(max-width: 1199.98px)" srcset="@/assets/curso/temas/t3/21A.svg")
            img.diagrama.mx-auto(src="@/assets/curso/temas/t3/21.svg" alt="Diagrama de flujo del recorrido de un instrumento archivístico en seis etapas. Comienza con la elaboración a partir del cuadro de clasificación documental y la aprobación mediante acta del Comité Institucional. Siguen la convalidación, la inscripción en el RUSD con su certificado, la publicación y la actualización con registro de cambios.")

      p(data-aos="fade") La siguiente tabla reúne los datos que se verifican en un instrumento antes de aplicarlo.
      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-19")
          strong= 'Tabla 19. '
          | Datos que se verifican en un instrumento
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-19")
          table(aria-labelledby="tabla-19")
            thead
              tr
                th(scope="col") Dato a verificar
                th(scope="col") Por qué importa
                th(scope="col") Pregunta de control
            tbody
              tr
                td Productor
                td Cada despacho tiene su instrumento
                td ¿Es la TRD del despacho que produjo la pieza?
              tr
                td Versión
                td Pueden coexistir versiones sucesivas
                td ¿Cuál estaba vigente cuando se produjo el documento?
              tr
                td Aprobación
                td Sin aprobación no hay respaldo
                td ¿Hay acto o acta de aprobación y de convalidación?
              tr
                td Periodo de aplicación
                td Una TRD no se aplica a periodos anteriores sin TRD
                td ¿El documento es de un periodo cubierto?
              tr
                td Retención y disposición
                td Determinan el destino
                td ¿Se contó la retención con la regla del instrumento?

      p(data-aos="fade") #[strong Ejemplo ilustrativo con datos ficticios.] Una TRD ficticia del Despacho X (versión 2, aprobada en 2022) asigna a la subserie Proceso A una retención de 5 años en gestión y 10 en central, con disposición de selección. Un expediente de 2009 no se rige por esa TRD si el despacho no la tenía entonces; corresponde examinar si se aplicó una versión anterior o una TVD. Proponer una eliminación con la TRD de 2022 sería un error de periodo.

      .p-4.mb-4.fondo-azul.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Importante
            p El Instructivo I-AGD-01 de la Rama Judicial indica que la retención de un expediente se cuenta desde el año siguiente al de su cierre, en años completos, y que el desarchivo interrumpe ese conteo. Se aplica al expediente completo, no a piezas aisladas.

      .p-4.mb-4.fondo-arena.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Error frecuente
            p #[strong Error:] proponer eliminar documentos porque ya cumplieron sus tiempos sin verificar la versión de la TRD ni el cierre del expediente. Consecuencia: pérdida irreversible. Detección: exigir el acto de aprobación y la fecha de cierre. Prevención: toda propuesta de disposición cita instrumento, versión, serie y cómputo.

      h4 Lectura de una TRD y cómputo de la retención
      p(data-aos="fade") Leer una TRD es leer filas, y cada una asocia una serie o subserie con sus tipos documentales, los años de retención en el archivo de gestión y en el central, y la disposición final. La Tabla 20 reproduce un fragmento ficticio solo para practicar la lectura.

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-20")
          strong= 'Tabla 20. '
          | Fragmento de una TRD ficticia (versión 2, aprobada en 2022)
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-20")
          table(aria-labelledby="tabla-20")
            thead
              tr
                th(scope="col") Código (ficticio)
                th(scope="col") Serie y subserie
                th(scope="col") Gestión
                th(scope="col") Central
                th(scope="col") Disposición final
            tbody
              tr
                td 900.10
                td Procesos A. Proceso tipo 1
                td 5 años
                td 10 años
                td Selección
              tr
                td 900.20
                td Procesos A. Proceso tipo 2
                td 3 años
                td 7 años
                td Conservación total
              tr
                td 900.30
                td Informes. Informe de gestión
                td 2 años
                td 3 años
                td Eliminación
        figcaption.mt-2
          strong.me-1 Nota.
          | Datos inventados con fines formativos; no corresponden a ninguna TRD real.

      .row.g-4.justify-content-center.mb-4(data-aos="fade")
        .d-flex.flex-column.col-lg-9
          p #[strong Cómputo.] Un expediente del proceso tipo 1 se cierra en 2019. Según la regla del instructivo, la retención empieza a contarse desde el año siguiente al cierre, en años completos, es decir, desde 2020. Con 5 años en gestión, el periodo llega hasta 2024; con 10 años en central, hasta 2034. Si el expediente se desarchiva en 2022, el conteo se interrumpe y se reinicia cuando se vuelva a cerrar. Cada paso del cálculo se anota con su fuente.
          .p-4.mb-4.fondo-azul.aviso
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
              .col
                h4 Error frecuente
                p #[strong Error:] contar desde la fecha del último documento o desde la fecha de la TRD. Consecuencia: una disposición anticipada o tardía. Detección: recalcular con la fecha formal de cierre. Prevención: documentar el cierre y la regla de cómputo en la propuesta.
          p #[strong Práctica y transferencia.] El aprendiz decide, para tres conjuntos (2009, 2015 y 2023) y una TRD ficticia aprobada en 2022, qué instrumento exige verificar. Transfiere el análisis a un proceso reabierto. ¿Qué efecto tiene el desarchivo sobre el conteo?
        .col-9.col-md-6.col-lg-3
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t2/34.png" alt="")

      Separador
      .titulo-segundo.color-acento-botones(id="t_3_4" data-aos="fade-left")
        h2 3.4 Organización y trazabilidad del expediente

      .row.align-items-center.bg-right.shadow.mb-5.mx-0(data-aos="fade")
        .col-lg-7.p-4.p-lg-5
          .row.align-items-center.g-3
            .col-auto.d-none.d-md-block
              img.icono-tema(src="@/assets/curso/temas/t3/22.svg" alt="")
            .col
              p.mb-0
                strong.me-1 Situación de apertura.
                | En la bandeja de EJ-047 hay cuatro piezas sueltas. Dos parecen del expediente, una parece de otro trámite y una no puede identificarse. Hay que decidir dónde se ubican hoy y qué queda registrado para quien decida mañana.
        .col-9.col-md-6.col-lg-5.mx-auto.align-self-end
          figure
            img.ilustracion-banner.mx-auto(src="@/assets/curso/temas/t3/23.svg" alt="")

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Qué ordena el Instructivo I-AGD-01 y qué no

      .row.g-4.justify-content-center.mb-4.flex-lg-row-reverse(data-aos="fade")
        .d-flex.flex-column.col-lg-9
          p El #[a(href="https://www.ramajudicial.gov.co/documents/8957139/23136201/I-AGD-01%2BInstructivo%2Baplicacion%2BTRD%2Borganizacion%2Barchivos.pdf/9ddc61c6-6539-4559-bca8-d69996c50ea6" target="_blank" rel="noopener noreferrer") Instructivo I-AGD-01] de la Rama Judicial orienta la aplicación de la TRD y la organización de los archivos de gestión. Entre sus pautas están no crear expedientes genéricos, organizar los expedientes digitales con el mismo esquema de la TRD, conformar cada carpeta con un número limitado de folios (alrededor de 200) y abrir un nuevo tomo cuando se supera, foliar a lápiz en la esquina superior derecha tachando de forma oblicua los errores, rotular las unidades de conservación e inventariar con el formato FUID (F-AGD-02). Lo que el instructivo no trae es un procedimiento específico para piezas fuera de lugar ni hojas de control. Por eso este material propone una ruta de ubicación provisional, que complementa lo que el instructivo ordena sin pretender ser parte de él.
          .p-4.mb-4.fondo-claro.rounded-3
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/t3/25.svg" alt="")
              .col
                p El Consejo Superior de la Judicatura adoptó en 2025, mediante el Acuerdo PCSJA25-12273, las tablas de retención documental para procesos judiciales de varias jurisdicciones, y el Acuerdo PCSJA25-12276 aclaró ese y otros acuerdos del mismo año. Para aplicarlos, el aprendiz consulta los textos oficiales y la TRD publicada del despacho; este material no atribuye series, códigos ni tiempos a esos actos.
        .col-9.col-md-6.col-lg-3
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t3/24.png" alt="")

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Ruta de ubicación provisional de piezas

      .row.align-items-center.g-3.mb-4(data-aos="fade")
        .col-auto.d-none.d-md-block
          img.icono-lectura(src="@/assets/curso/temas/t3/26.svg" alt="")
        .col
          p Ubicación provisional es colocar una pieza en un lugar transitorio, identificado y reversible, mientras se establece cuál es su ubicación definitiva. Los ocho pasos de la ruta (propuesta de este material) protegen el orden original y la evidencia:
          p.mb-0 La siguiente figura presenta la ruta de ubicación provisional de piezas.

      figure.mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones
          strong= 'Figura 8. '
          | Ruta de ubicación provisional
        .fondo-claro.p-2.p-md-5.overflow-auto(tabindex="0" role="region" aria-label="Ruta de ubicación provisional")
          picture.d-block
            source(media="(max-width: 1199.98px)" srcset="@/assets/curso/temas/t3/27A.svg")
            img.diagrama.mx-auto(src="@/assets/curso/temas/t3/27.svg" alt="Diagrama de flujo con ocho pasos para la ubicación provisional de una pieza documental. Se evita moverla o foliarla, se registran su estado y ubicación, se identifica la pieza, se determinan su procedencia y función, se coteja con el índice, la radicación y el instrumento, se ubica provisionalmente, se anota en la hoja de control y se eleva la decisión.")

      p(data-aos="fade") La hoja de control es el registro donde queda cada pieza con su estado: qué se encontró, dónde, qué se decidió provisionalmente, qué falta y quién debe resolver. Es un instrumento de trabajo de este material, no un formato oficial.
      p(data-aos="fade") La siguiente tabla presenta la hoja de control diligenciada para las piezas de la bandeja de EJ-047.

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-21")
          strong= 'Tabla 21. '
          | Hoja de control de la bandeja de EJ-047
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-21")
          table(aria-labelledby="tabla-21")
            thead
              tr
                th(scope="col") Pieza
                th(scope="col") Qué se encontró
                th(scope="col") Procedencia y función
                th(scope="col") Ubicación provisional
                th(scope="col") Pendiente
            tbody
              tr
                td.text-center P1
                td Memorial con radicación de EJ-047, sin folio
                td Presentado por una parte; función: actuación del proceso
                td Sobre separado, junto a EJ-047
                td Constancia de fecha y hora de recibido
              tr
                td.text-center P2
                td Segunda copia idéntica de la pieza 03
                td Duplicado
                td Se conserva junto a la pieza 03, marcada como copia
                td Decisión del responsable sobre depuración
              tr
                td.text-center P3
                td Acta con radicación de otro proceso
                td Otro trámite
                td Sobre rotulado para remitir al expediente que corresponde
                td Confirmar destino y registrar el traslado
              tr
                td.text-center P4
                td Hoja sin fecha ni firma
                td No identificable
                td Sobre aparte rotulado sin identificar
                td Identificar; no depurar hasta entonces
        figcaption.mt-2
          strong.me-1 Nota.
          | Caso ficticio con fines formativos.

      p(data-aos="fade") #[strong Razonamiento modelado.] En P2 hay dos errores posibles: descartar la copia por estar repetida o foliarla como pieza nueva. Ninguno es correcto. El duplicado se conserva identificado hasta que el responsable decida, porque puede haber sido el que se notificó y no el que se archivó. En P3, la pieza se envía a su dueño con constancia, porque integrarla a EJ-047 sería contaminar su procedencia.

      .p-4.mb-4.fondo-arena.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Error frecuente
            p Error: foliar una pieza de procedencia dudosa para dejar el expediente completo. Consecuencia: el folio dota a la pieza de una apariencia de pertenencia que no tiene y es difícil de revertir. Detección: revisar si hay folios con tachado o numeración fuera de secuencia. Prevención: no foliar hasta acreditar la procedencia.

      .p-4.mb-4.fondo-azul.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Importante
            p Una falta de radicación no se corrige escribiendo el número a mano. Se registra como pendiente y se solicita al responsable la constancia que corresponda.

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Duplicados y faltas de radicación

      p(data-aos="fade") Los duplicados y las piezas sin radicación son las dos fuentes más comunes de desorden en un expediente en tránsito. Se tratan con un principio común, según el cual se conserva la evidencia y se pide la constancia al responsable; no se corrige por conjetura.
      p(data-aos="fade") La siguiente tabla indica qué no hacer y qué hacer ante duplicados y faltas de radicación.

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-22")
          strong= 'Tabla 22. '
          | Tratamiento de duplicados y faltas de radicación
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-22")
          table(aria-labelledby="tabla-22")
            thead
              tr
                th(scope="col") Situación
                th(scope="col") Qué no hacer
                th(scope="col") Qué hacer
                th(scope="col") Evidencia que se conserva
            tbody
              tr
                td Dos copias idénticas
                td Descartar una por estar repetida
                td Marcar la copia, comparar huellas o contenido, consultar cuál se notificó
                td Ambas copias y el resultado de la comparación
              tr
                td Dos versiones distintas
                td Quedarse con la más reciente
                td Conservar ambas y solicitar el historial
                td Ambas versiones y su registro
              tr
                td Pieza sin radicación
                td Escribir la radicación a mano
                td Ubicar provisionalmente y pedir la constancia
                td La pieza y la solicitud
              tr
                td Pieza con radicación ajena
                td Integrarla por cercanía
                td Remitir al expediente correcto con registro
                td Copia del registro del traslado

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Trazabilidad de movimientos

      .franja.franja-arena.mb-5
        .row.align-items-center.g-3.mb-4(data-aos="fade")
          .col-auto.d-none.d-md-block
            img.icono-lectura(src="@/assets/curso/temas/t3/28.svg" alt="")
          .col
            p.mb-0 La trazabilidad no termina cuando una pieza se ubica, pues cada vez que un expediente o una pieza sale de su lugar (consulta, préstamo, traslado, desarchivo) debe quedar registrado. El registro de movimientos permite responder dónde estuvo una pieza, quién la tuvo y cuándo volvió, y es la herramienta que evita que un faltante se atribuya a quien no corresponde.

        .row.align-items-center.justify-content-center.g-4(data-aos="fade")
          .col-lg-4.d-none.d-lg-block
            img(src="@/assets/curso/temas/t3/29.png" alt="")
          .col-lg-8
            SlyderF(columnas="col-12 col-md-6")
              .tarjeta.tarjeta--blanca.overflow-hidden.text-center.h-100
                img(src="@/assets/curso/temas/t3/30.png" alt="")
                .p-4
                  h4 Identificación de la pieza o unidad
                  p.mb-0 Evita confundir expedientes o tomos.

              .tarjeta.tarjeta--blanca.overflow-hidden.text-center.h-100
                img(src="@/assets/curso/temas/t3/31.png" alt="")
                .p-4
                  h4 Fecha y hora de salida y de retorno
                  p.mb-0 Delimita la responsabilidad en el tiempo.

              .tarjeta.tarjeta--blanca.overflow-hidden.text-center.h-100
                img(src="@/assets/curso/temas/t3/32.png" alt="")
                .p-4
                  h4 Quién la retira y quién la entrega
                  p.mb-0 Atribuye la custodia.

              .tarjeta.tarjeta--blanca.overflow-hidden.text-center.h-100
                img(src="@/assets/curso/temas/t3/33.png" alt="")
                .p-4
                  h4 Motivo
                  p.mb-0 Permite verificar que el movimiento era legítimo.

              .tarjeta.tarjeta--blanca.overflow-hidden.text-center.h-100
                img(src="@/assets/curso/temas/t3/34.png" alt="")
                .p-4
                  h4 Estado al salir y al volver
                  p.mb-0 Detecta pérdidas o alteraciones.

      .p-4.mb-4.fondo-celeste.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Reflexione
            p Si una pieza aparece sin folio dos semanas después de haber sido consultada, ¿qué registro permitiría saber quién la tuvo y en qué estado la devolvió?

      p(data-aos="fade") #[strong Práctica y transferencia.] El aprendiz diligencia la hoja de control para las cuatro piezas y ordena los ocho pasos. Transfiere el procedimiento a un caso en que el tomo 2 de un expediente quedó guardado en la caja de otro. ¿Qué se registra antes de moverlo y quién autoriza?

      Separador
      .titulo-segundo.color-acento-botones(id="t_3_5" data-aos="fade-left")
        h2 3.5 IA de apoyo y verificación humana en la organización

      .row.align-items-center.bg-right.shadow.mb-5.mx-0.bg-izquierda.flex-lg-row-reverse(data-aos="fade")
        .col-lg-7.p-4.p-lg-5
          .row.align-items-center.g-3.flex-row-reverse
            .col-auto.d-none.d-md-block
              img.icono-tema(src="@/assets/curso/temas/t3/33.svg" alt="")
            .col
              p.mb-0
                strong.me-1 Situación de apertura.
                | El asistente simulado recomienda: Clasificar P4 como subserie Y, código 000, y eliminar P2 por duplicado. El código no existe en la TRD ficticia del despacho. Por eso, antes de aceptar una recomendación de clasificación, es necesario auditarla.
        .col-9.col-md-6.col-lg-5.mx-auto.align-self-end
          figure
            img.ilustracion-banner.mx-auto(src="@/assets/curso/temas/t3/32.svg" alt="")

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Sugerencia verificable e inferencia sin soporte

      .row.g-4.justify-content-center.mb-4(data-aos="fade")
        .d-flex.flex-column.col-lg-9
          .p-4.mb-4.fondo-rosa.rounded-3
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/t3/34.svg" alt="")
              .col
                p Una sugerencia verificable puede contrastarse con un instrumento o un registro: la pieza P1 lleva la radicación de EJ-047 en su encabezado. Una inferencia sin soporte afirma algo que ninguna fuente entregada establece: P4 es un borrador. La primera se comprueba y puede usarse; la segunda se registra como hipótesis. Las herramientas de IA producen ambas con la misma seguridad aparente, de modo que la forma de la respuesta no sirve para distinguirlas.
          p La siguiente tabla presenta la auditoría de las recomendaciones del asistente sobre las piezas de la bandeja.
        .col-9.col-md-6.col-lg-3
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t3/35.png" alt="")

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-23")
          strong= 'Tabla 23. '
          | Auditoría de recomendaciones del asistente
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-23")
          table(aria-labelledby="tabla-23")
            thead
              tr
                th(scope="col") Recomendación del asistente
                th(scope="col") Contraste
                th(scope="col") Clasificación
                th(scope="col") Acción
            tbody
              tr
                td P1 pertenece a EJ-047 porque la radicación coincide
                td Radicación registrada en la pieza
                td Verificable
                td Aceptar con constancia del cotejo
              tr
                td P4 es subserie Y, código 000
                td El código no figura en la TRD
                td Inferencia sin soporte
                td Descartar y registrar el error
              tr
                td Eliminar P2 por duplicado
                td No se sabe cuál copia se notificó
                td Sin soporte suficiente
                td Conservar identificada hasta decisión
              tr
                td P3 es de otro proceso
                td Radicación distinta en el encabezado
                td Verificable
                td Remitir con registro
        figcaption.mt-2
          strong.me-1 Nota.
          | Caso ficticio con fines formativos.

      .franja.franja-arena
        h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
          img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
          span Condiciones de una instrucción profesional auditable

        p.mb-5(data-aos="fade") Para pedir apoyo a la IA en tareas de organización, la instrucción incluye cinco condiciones. Así se reduce el riesgo de códigos inventados y se facilita el contraste:

        .row.align-items-center.justify-content-center.g-4(data-aos="fade")
          .col-lg-4.d-none.d-lg-block
            img(src="@/assets/curso/temas/t3/36.png" alt="")
          .col-lg-8
            SlyderF(columnas="col-12 col-md-6")
              .tarjeta.tarjeta--blanca.overflow-hidden.text-center.h-100
                img(src="@/assets/curso/temas/t3/37.png" alt="")
                .p-4
                  h4 Fuente única
                  p.mb-0 La TRD aprobada es la única fuente de series y códigos.

              .tarjeta.tarjeta--blanca.overflow-hidden.text-center.h-100
                img(src="@/assets/curso/temas/t3/38.png" alt="")
                .p-4
                  h4 Respuesta ante la falta de serie
                  p.mb-0 Se ordena responder no hay serie aplicable cuando no la haya.

              .tarjeta.tarjeta--blanca.overflow-hidden.text-center.h-100
                img(src="@/assets/curso/temas/t3/39.png" alt="")
                .p-4
                  h4 Cita del instrumento
                  p.mb-0 Se exige citar el campo del instrumento que sostiene cada respuesta.

              .tarjeta.tarjeta--blanca.overflow-hidden.text-center.h-100
                img(src="@/assets/curso/temas/t3/40.png" alt="")
                .p-4
                  h4 Separación de hechos y supuestos
                  p.mb-0 Se separa lo registrado de lo supuesto.

              .tarjeta.tarjeta--blanca.overflow-hidden.text-center.h-100
                img(src="@/assets/curso/temas/t3/41.png" alt="")
                .p-4
                  h4 Anonimización
                  p.mb-0 Se anonimizan los nombres y los radicados.
        p.mt-5(data-aos="fade") #[strong Razonamiento modelado.] El especialista pregunta, ante cada recomendación, ¿qué campo del instrumento la sostiene? Si no puede señalar el campo, la recomendación no se usa. Esa pregunta sencilla habría detectado el código inexistente y la eliminación sin soporte.

      .p-4.mb-4.fondo-arena.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Tener en cuenta
            p El uso de IA con información de expedientes está sujeto a los lineamientos de la Rama Judicial y a la protección de datos personales (Ley 1581 de 2012) y reserva documental (Ley 1712 de 2014). Un expediente real no se carga en herramientas externas sin autorización institucional.

      .p-4.mb-4.fondo-azul.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Reflexione
            p Si una herramienta acertara el 90 % de las clasificaciones, ¿qué haría falta para saber en cuáles falló antes de que el error llegue al expediente?

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Decisión integradora sobre EJ-047

      p(data-aos="fade") Con el diagnóstico y la organización terminados, el despacho puede decidir si EJ-047 tiene condiciones documentales suficientes para continuar. Se proponen tres resultados, que no son categorías legales sino una forma de comunicar la decisión:

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-24")
          strong= 'Tabla 24. '
          | Resultados posibles de la decisión
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-24")
          table(aria-labelledby="tabla-24")
            thead
              tr
                th(scope="col") Resultado
                th(scope="col") Cuándo aplica
                th(scope="col") Qué se registra
            tbody
              tr
                td Continuar el trámite
                td Los hallazgos no comprometen la actuación pendiente y los pendientes no la afectan
                td Hallazgos, soportes y pendientes de baja incidencia
              tr
                td Continuar con reservas
                td Hay pendientes que podrían afectar la actuación, pero no la impiden
                td Pendientes, plazo de subsanación y responsable
              tr
                td Corregir y reportar antes
                td Hay incidencias que comprometen la actuación (por ejemplo, no saber cuál versión del memorial se presentó)
                td Reporte con hallazgos, constancias solicitadas y acción propuesta

      p.mb-5(data-aos="fade") En EJ-047, el memorial pendiente depende de saber cuál es la versión que se presentó. Mientras eso no se acredite, el resultado es #[strong corregir y reportar antes], no porque el expediente esté alterado, sino porque la actuación depende de una pieza cuya procedencia no está acreditada. La decisión se sustenta con los registros de las dos partes del componente y se eleva a quien tiene la competencia.

      .p-4.mb-4.fondo-arena.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Reflexione
            p ¿Qué evidencia mínima bastaría para pasar el resultado de corregir y reportar antes a continuar con reservas?

      .row.align-items-center.g-3.mb-4.flex-row-reverse(data-aos="fade")
        .col-auto.d-none.d-md-block
          img.icono-lectura(src="@/assets/curso/temas/t3/40.svg" alt="")
        .col
          p.mb-0 #[strong Práctica y transferencia.] El aprendiz audita cinco recomendaciones del asistente y clasifica cada una. Transfiere el método a una sugerencia de eliminar un expediente porque ya cumplió sus tiempos. ¿Qué cuatro datos exige verificar antes de aceptarla (instrumento, versión, serie y cómputo)?
</template>

<script>
export default {
  name: 'Tema3',
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
