<template lang="pug">
  .curso-main-container.pb-3.expediente
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-botones(data-aos="fade-up")
        .titulo-principal__numero
          span 1
        h1 El reto integrador: el expediente EJ-047 bajo revisión

      .row.align-items-center.bg-right.shadow.mb-5.mx-0.overflow-hidden(data-aos="fade")
        .col-lg-7.p-4.px-xl-5.py-xxl-5
          p.mb-0 Un despacho judicial debe continuar la gestión de un proceso cuyo expediente, identificado como EJ-047, reúne documentos físicos y electrónicos con inconsistencias de organización, integridad y trazabilidad. El aprendiz asume el rol de servidor de la Rama Judicial responsable de apoyar la gestión documental. Para ello, evalúa las inconsistencias, contrasta la información, determina las acciones que permiten recuperar la confiabilidad del expediente y utiliza la inteligencia artificial como apoyo, sin sustituir su criterio profesional. Al final decide, con argumentos verificables, si el expediente cuenta con condiciones documentales suficientes para continuar su trámite o si requiere correcciones y reportes previos.
        .col-9.col-md-6.col-lg-5.mx-auto.align-self-lg-stretch.px-lg-0.px-xl-3
          figure.h-100
            img.ilustracion-banner.mx-auto.h-100.object-fit-cover(src="@/assets/curso/temas/t1/01.svg" alt="")

      p(data-aos="fade") La tabla 1 resume lo que el despacho encontró al abrir el expediente. Es la única información de partida, y todo lo demás debe establecerse con evidencia.

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-1")
          strong= 'Tabla 1. '
          | Expediente EJ-047: piezas halladas
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-1")
          table(aria-labelledby="tabla-1")
            thead
              tr
                th.text-center(scope="col") N.º
                th(scope="col") Pieza
                th(scope="col") Soporte
                th.text-center(scope="col") En el índice
                th(scope="col") Estado inicial
            tbody
              tr
                td.text-center 01
                td Demanda
                td Físico, fls. 1-12
                td.text-center Sí
                td Sin novedades
              tr
                td.text-center 02
                td Auto admisorio
                td Electrónico
                td.text-center Sí
                td Sin novedades
              tr
                td.text-center 03
                td Notificación al demandado
                td Electrónico
                td.text-center Sí
                td Sin novedades
              tr
                td.text-center 04
                td Contestación de la demanda
                td Físico, fls. 13-30
                td.text-center Sí
                td Sin novedades
              tr
                td.text-center 05
                td Memorial de actuación, versión A
                td Electrónico
                td.text-center Sí
                td Fecha 12/03/2024
              tr
                td.text-center 06
                td Memorial de actuación, versión B
                td Electrónico
                td.text-center Sí
                td Mismo nombre y fecha que la 05, contenido distinto; sin constancia de quién la incorporó
              tr
                td.text-center 07
                td Providencia del 18/04/2024
                td Electrónico
                td.text-center Sí
                td Sin registro de recepción
              tr
                td.text-center 08
                td Anexo de pruebas
                td Electrónico
                td.text-center No figura
                td Almacenado, pero omitido del índice
              tr
                td.text-center 09
                td Informe técnico
                td Electrónico
                td.text-center Sí
                td El único ejemplar está en una cuenta personal de un servidor
        figcaption.mt-2
            strong.me-1 Nota.
            | Caso ficticio con fines formativos.

      .row.align-items-center.g-3.mb-4(data-aos="fade")
        .col-auto.d-none.d-md-block
          img.icono-lectura(src="@/assets/curso/temas/t1/02.svg" alt="")
        .col
          p El recorrido de este componente responde dos preguntas rectoras. La primera es cómo determinar si un expediente judicial conserva trazabilidad, integridad y valor probatorio suficientes para respaldar una actuación. La segunda es cómo determinar dónde pertenece cada documento, qué instrumento respalda su organización y qué comprobaciones deben preceder cualquier modificación del expediente.
          p.mb-0 La siguiente figura resume la ruta que sigue el reto integrador, desde la recepción del expediente hasta la decisión final.

      figure.mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones
          strong= 'Figura 1. '
          | Ruta del reto integrador
        .fondo-claro.p-2.p-md-5.overflow-auto(tabindex="0" role="region" aria-label="Ruta del reto integrador")
          picture.d-block
            source(media="(max-width: 1199.98px)" srcset="@/assets/curso/temas/t1/03A.svg")
            img.diagrama.mx-auto(src="@/assets/curso/temas/t1/03.svg" alt="Diagrama de flujo del reto EJ-047. Ante las inconsistencias entre las piezas físicas y electrónicas, se diagnostica la confiabilidad del expediente, se organizan los documentos con instrumentos archivísticos y se decide, con base en la evidencia, si corresponde continuar el trámite o corregir y reportar las inconsistencias.")
        figcaption.mt-2
          strong.me-1 Nota.
          | Caso ficticio con fines formativos.

      .p-4.mb-4.fondo-azul.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Importante
            p Ningún dato del caso es real. Cuando una unidad usa series, códigos, fechas o tiempos de retención, son ilustrativos y se rotulan como tales. Para aplicar un instrumento real, el aprendiz siempre consulta la versión aprobada y vigente de su despacho.

      .p-4.mb-4.fondo-arena.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Tener en cuenta
            p La inteligencia artificial que aparece en el caso es un asistente simulado. No recibe expedientes reales ni información reservada. En la práctica, cualquier uso de IA con información judicial debe ajustarse a los lineamientos institucionales y a la protección de datos personales.

      Separador
      .titulo-segundo.color-acento-botones(id="t_1_1" data-aos="fade-left")
        h2 1.1 El método de razonamiento del componente

      .row.g-4.justify-content-center.mb-4(data-aos="fade")
        .d-flex.flex-column.col-lg-9
          .p-4.mb-4.fondo-rosa.rounded-3
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/t1/04.svg" alt="")
              .col
                p Cada tema sigue la misma secuencia: una situación del expediente EJ-047, el marco conceptual y normativo necesario, un procedimiento aplicable, un ejemplo razonado, los errores más frecuentes (con su consecuencia, su detección y su prevención) y una práctica con transferencia a otra situación. Esa secuencia modela el razonamiento de un especialista, que consiste en separar lo registrado de lo inferido, exigir soporte para cada afirmación y registrar lo que no puede acreditarse en lugar de darlo por resuelto.
        .col-9.col-md-6.col-lg-3
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t1/05.png" alt="")

      .franja.franja-arena
        p.mb-5(data-aos="fade") Para leer con claridad las fuentes, el aprendiz distingue cinco tipos de enunciado. En un informe documental, solo los hechos y las normas sustentan una conclusión. Los cinco tipos se describen a continuación:

        .row.align-items-center.justify-content-center.g-4(data-aos="fade")
          .col-lg-4.d-none.d-lg-block
            img(src="@/assets/curso/temas/t1/06.png" alt="")
          .col-lg-8
            SlyderF(columnas="col-12 col-md-6")
              .tarjeta.tarjeta--blanca.overflow-hidden.text-center.h-100
                img(src="@/assets/curso/temas/t1/07.png" alt="")
                .p-4
                  h4 Hecho
                  p.mb-0 Lo que se encuentra y se comprueba en el expediente.

              .tarjeta.tarjeta--blanca.overflow-hidden.text-center.h-100
                img(src="@/assets/curso/temas/t1/08.png" alt="")
                .p-4
                  h4 Norma
                  p.mb-0 Lo que ordena una disposición vigente.

              .tarjeta.tarjeta--blanca.overflow-hidden.text-center.h-100
                img(src="@/assets/curso/temas/t1/09.png" alt="")
                .p-4
                  h4 Recomendación
                  p.mb-0 Lo que sugiere una guía o un instructivo.

              .tarjeta.tarjeta--blanca.overflow-hidden.text-center.h-100
                img(src="@/assets/curso/temas/t1/10.png" alt="")
                .p-4
                  h4 Ejemplo
                  p.mb-0 Una ilustración ficticia que ayuda a comprender un concepto o un procedimiento.

              .tarjeta.tarjeta--blanca.overflow-hidden.text-center.h-100
                img(src="@/assets/curso/temas/t1/11.png" alt="")
                .p-4
                  h4 Opinión
                  p.mb-0 Una valoración sin soporte. No sustenta conclusiones en un informe documental.

      Separador
      .titulo-segundo.color-acento-botones(id="t_1_2" data-aos="fade-left")
        h2 1.2 Roles y responsabilidades en la revisión

      p(data-aos="fade") En la revisión de EJ-047 intervienen varios roles, cada uno con una responsabilidad y un límite definidos, como se presenta en la siguiente tabla.

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-2")
          strong= 'Tabla 2. '
          | Roles en la revisión de EJ-047
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-2")
          table(aria-labelledby="tabla-2")
            thead
              tr
                th(scope="col") Rol
                th(scope="col") Responsabilidad en el caso
                th(scope="col") Límite
            tbody
              tr
                td Servidor de apoyo documental (rol del aprendiz)
                td Contrastar, documentar y proponer controles
                td No modifica piezas ni índice sin autorización
              tr
                td Responsable del expediente
                td Decidir sobre correcciones, incorporaciones y ubicaciones definitivas
                td Decide con base en el reporte y sus soportes
              tr
                td Administración del sistema
                td Entregar registros, historial y permisos
                td No interpreta el valor documental
              tr
                td Herramienta de IA
                td Proponer qué revisar y ordenar información
                td No decide ni certifica

      .franja.franja-gris
        Separador
        .titulo-segundo.color-acento-botones(id="t_1_3" data-aos="fade-left")
          h2 1.3 Cómo leer una fuente normativa

        .row.align-items-center.g-3.mb-4(data-aos="fade")
          .col-auto.d-none.d-md-block
            img.icono-lectura(src="@/assets/curso/temas/t1/12.svg" alt="")
          .col
            p.mb-0 El componente cita normas, acuerdos e instructivos. Una guía técnica orienta; una ley o un acuerdo obligan dentro de su ámbito. Mezclar ambas en un informe sin distinguirlas hace que una recomendación parezca una obligación. Para usarlas con rigor, cada cita se lee con cuatro preguntas:
        .row.g-4.mb-5(data-aos="fade")
          .col-md-6.col-lg-3

            .tarjeta.tarjeta--blanca.overflow-hidden.shadow-sm.text-center.h-100
              img(src="@/assets/curso/temas/t1/13.png" alt="")
              .p-4
                h4 Tipo de fuente
                p.mb-0 ¿Qué tipo de fuente es? Puede tratarse de una ley, un acuerdo, un instructivo o una guía.
          .col-md-6.col-lg-3

            .tarjeta.tarjeta--blanca.overflow-hidden.shadow-sm.text-center.h-100
              img(src="@/assets/curso/temas/t1/14.png" alt="")
              .p-4
                h4 Autoridad y alcance
                p.mb-0 ¿Quién la expide y con qué alcance?
          .col-md-6.col-lg-3

            .tarjeta.tarjeta--blanca.overflow-hidden.shadow-sm.text-center.h-100
              img(src="@/assets/curso/temas/t1/15.png" alt="")
              .p-4
                h4 Contenido exacto
                p.mb-0 ¿Qué dice exactamente el artículo o numeral citado?
          .col-md-6.col-lg-3

            .tarjeta.tarjeta--blanca.overflow-hidden.shadow-sm.text-center.h-100
              img(src="@/assets/curso/temas/t1/16.png" alt="")
              .p-4
                h4 Vigencia
                p.mb-0 ¿Es la versión vigente de la fuente?

      .p-4.mb-4.fondo-rosa.rounded-3(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/t1/17.svg" alt="")
          .col
            p La siguiente tabla resume los tipos de fuente que cita el componente, su fuerza y la forma de citarlos en un informe.

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-3")
          strong= 'Tabla 3. '
          | Fuentes y su fuerza
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-3")
          table(aria-labelledby="tabla-3")
            thead
              tr
                th(scope="col") Tipo de fuente
                th(scope="col") Fuerza
                th(scope="col") Cómo se cita en un informe
            tbody
              tr
                td Ley
                td Obligatoria en su ámbito
                td Número, año y artículo
              tr
                td Acuerdo del AGN o del Consejo Superior
                td Obligatorio para los destinatarios
                td Número, año y numeral o artículo
              tr
                td Instructivo o protocolo institucional
                td Obligatorio dentro de la institución que lo adopta
                td Nombre, código, versión y sección
              tr
                td Guía técnica
                td Orientación metodológica
                td Título, año y apartado; se presenta como recomendación
</template>

<script>
export default {
  name: 'Tema1',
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
