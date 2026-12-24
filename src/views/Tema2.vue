<template lang="pug">
  .curso-main-container.pb-3.expediente
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-botones(data-aos="fade-up")
        .titulo-principal__numero
          span 2
        h1 Diagnóstico de confiabilidad documental

      .row.align-items-center.bg-right.shadow.mb-5.mx-0(data-aos="fade")
        .col-lg-7.p-4.p-lg-5
          .row.align-items-center.g-3
            .col-auto.d-none.d-md-block
              img.icono-tema(src="@/assets/curso/temas/t2/01.svg" alt="")
            .col
              p.mb-0 Este capítulo desarrolla el diagnóstico de la confiabilidad documental del expediente EJ-047, desde las obligaciones archivísticas hasta la verificación humana de la evidencia digital.
        .col-9.col-md-6.col-lg-5.mx-auto.align-self-end
          figure
            img.ilustracion-banner.mx-auto(src="@/assets/curso/temas/t2/02.svg" alt="")

      Separador
      .titulo-segundo.color-acento-botones(id="t_2_1" data-aos="fade-left")
        h2 2.1 Contextualización: EJ-047 y la pregunta por la confiabilidad

      .row.g-4.justify-content-center.mb-4(data-aos="fade")
        .d-flex.flex-column.col-lg-7
          p El despacho debe resolver un memorial pendiente y necesita saber si puede apoyarse en el expediente tal como está. Al revisarlo aparecen cuatro situaciones: dos versiones de una misma actuación sin constancia de quién incorporó la segunda; una providencia sin registro de recepción; un anexo que está almacenado pero no figura en el índice; y un informe técnico que solo existe en una cuenta personal. Ninguna de las cuatro prueba por sí sola que el expediente haya sido alterado, pero ninguna puede ignorarse.
          .p-4.mb-4.fondo-rosa.rounded-3
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/t2/03.svg" alt="")
              .col
                p El primer movimiento de un especialista no es corregir, sino ordenar la incertidumbre, es decir, separar lo que se registra de lo que se supone, identificar qué condición documental queda comprometida en cada caso y determinar qué prueba permitiría verificarla. La Tabla 4 presenta ese primer ordenamiento para las cuatro situaciones.
        .col-9.col-md-6.col-lg-5
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t2/04.png" alt="")

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-4")
          strong= 'Tabla 4. '
          | Primer ordenamiento de las incidencias de EJ-047
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-4")
          table(aria-labelledby="tabla-4")
            thead
              tr
                th(scope="col") Situación
                th(scope="col") Condición comprometida
                th(scope="col") Prueba que permitiría verificarla
            tbody
              tr
                td Dos versiones de una actuación sin constancia de incorporación
                td Autenticidad y procedencia; integridad
                td Historial de incorporación, responsable, comparación de contenido y fechas en el registro del sistema
              tr
                td Providencia sin registro de recepción
                td Trazabilidad
                td Libro o registro de recepción, constancia de notificación, correo o acta de ingreso
              tr
                td Anexo almacenado y omitido del índice
                td Unidad e integridad del expediente
                td Cotejo entre carpeta, índice y referencias cruzadas; registro de quién lo cargó
              tr
                td Informe solo en una cuenta personal
                td Disponibilidad y procedencia
                td Copia institucional, constancia de quién lo produjo y de cuándo se trasladó al expediente

      .p-4.mb-4.fondo-azul.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Reflexione
            p Si el despacho resolviera el memorial hoy sin verificar nada, ¿qué riesgo asumiría respecto de la versión que tomó como válida? ¿Qué diferencia hay entre parece que está completo y se comprobó que está completo?

      p(data-aos="fade") Para resolver esas preguntas, el diagnóstico avanza en cuatro momentos: la obligación de respaldar las actuaciones, los atributos que se verifican, la ruta que protege la evidencia y la revisión crítica de lo que concluye una herramienta automatizada.

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Preguntas que el diagnóstico debe responder

      p(data-aos="fade") Un diagnóstico documental no es una impresión general sino una serie de preguntas con respuesta comprobable. Para EJ-047, el despacho necesita contestar las siguientes antes de apoyarse en el expediente:

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-5")
          strong= 'Tabla 5. '
          | Preguntas del diagnóstico
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-5")
          table(aria-labelledby="tabla-5")
            thead
              tr
                th(scope="col") Pregunta
                th(scope="col") Dónde se busca la respuesta
                th(scope="col") Tema que la resuelve
            tbody
              tr
                td ¿Qué actuaciones exigen respaldo y cuáles lo tienen?
                td Documentos y registros de recepción e incorporación
                td Obligaciones y función archivística
              tr
                td ¿El índice corresponde al contenido de la carpeta?
                td Índice, carpeta física y electrónica
                td Trazabilidad e integridad documental
              tr
                td ¿Qué hacer primero y qué no tocar?
                td Ruta de verificación
                td Ruta de verificación y regularización
              tr
                td ¿Qué prueba aporta un archivo electrónico y qué no?
                td Ley 527 de 1999, huella digital, historial
                td Evidencia digital y verificación humana
              tr
                td ¿Qué afirma la herramienta de IA y qué puede comprobarse?
                td Instrucción auditable y revisión crítica
                td Evidencia digital y verificación humana

      .p-4.mb-4.fondo-arena.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Tener en cuenta
            p Cada pregunta termina en una fuente. Si no se puede señalar una fuente, la respuesta no es un hallazgo: es, como máximo, una alerta o un indicio.

      Separador
      .titulo-segundo.color-acento-botones(id="t_2_2" data-aos="fade-left")
        h2 2.2 Obligaciones y función archivística

      .row.align-items-center.bg-right.shadow.mb-5.mx-0.bg-izquierda.flex-lg-row-reverse(data-aos="fade")
        .col-lg-7.p-4.p-lg-5
          .row.align-items-center.g-3.flex-row-reverse
            .col-auto.d-none.d-md-block
              img.icono-tema(src="@/assets/curso/temas/t2/06.svg" alt="")
            .col
              p.mb-0
                strong.me-1 Situación de apertura.
                | El despacho debe informar al superior qué actuaciones de EJ-047 están respaldadas por un documento y cuáles no. Antes de contar documentos, necesita saber qué obliga a respaldar una actuación y qué se entiende por respaldo.
        .col-9.col-md-6.col-lg-5.mx-auto.align-self-end
          figure
            img.ilustracion-banner.mx-auto(src="@/assets/curso/temas/t2/05.svg" alt="")

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span El marco: Ley 594 de 2000 y Acuerdo 001 de 2024

      .row.g-4.justify-content-center.mb-4(data-aos="fade")
        .d-flex.flex-column.col-lg-9
          p La Ley 594 de 2000 es la Ley General de Archivos. Sus cuatro primeros artículos fijan el terreno. El artículo 1 establece su objeto, que es dar las reglas y principios generales que regulan la función archivística del Estado; el artículo 2 delimita su ámbito, que alcanza a la administración pública en sus diferentes niveles y a otros sujetos que la propia ley señala; el artículo 3 define los términos con que se trabaja; y el artículo 4 enuncia los principios generales que orientan toda la función archivística. El aprendiz confirma siempre el alcance exacto en el texto del artículo antes de aplicarlo a un despacho concreto.
          .p-4.mb-4.fondo-rosa.rounded-3
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/t2/07.svg" alt="")
              .col
                p El Acuerdo 001 de 2024 del Archivo General de la Nación (AGN), llamado Acuerdo Único de la Función Archivística, desarrolla esa ley en lo técnico: organización de los documentos, instrumentos archivísticos, expediente electrónico y transferencias. Sus anexos contienen los formatos que se usan en el recorrido: el FUID (Anexo 3), el cuadro de clasificación documental (Anexo 5), la tabla de retención documental (Anexo 6) y la tabla de valoración documental (Anexo 7). La ley establece el qué y el porqué; el Acuerdo, el cómo.
        .col-9.col-md-6.col-lg-3
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t3/30.png" alt="")

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Función archivística, documento de archivo y expediente

      .row.mb-4(data-aos="fade")
        .col-12
          p.mb-0 La Ley 594 entiende la función archivística como el conjunto de actividades que recorren la vida del documento, desde su elaboración hasta su eliminación o su conservación permanente. Un documento de archivo es el registro de información producido o recibido por una persona o entidad en razón de sus actividades o funciones y que, por su valor administrativo, legal, fiscal, histórico u otro, debe conservarse según ese valor. Un documento original es la fuente primaria que reúne las características que permiten garantizar su autenticidad e integridad. Un expediente es el conjunto organizado de documentos de un mismo trámite, conservados juntos y en el orden en que se produjeron.

      .franja.franja-arena
        p.mb-4(data-aos="fade") Entre los principios del artículo 4 interesan especialmente tres para este componente, que se explican a continuación:
        .row.g-4.mb-4(data-aos="fade")
          .col-md-4

            .tarjeta.tarjeta--blanca.overflow-hidden.shadow-sm.text-center.h-100
              img(src="@/assets/curso/temas/t2/09.png" alt="")
              .p-4
                h4 Responsabilidad
                p.mb-0 Quien gestiona documentos responde por su organización, conservación y buen uso.
          .col-md-4

            .tarjeta.tarjeta--blanca.overflow-hidden.shadow-sm.text-center.h-100
              img(src="@/assets/curso/temas/t2/10.png" alt="")
              .p-4
                h4 Función de los archivos
                p.mb-0 En un Estado de derecho, los archivos cumplen un papel probatorio, garantizador y perpetuador.
          .col-md-4

            .tarjeta.tarjeta--blanca.overflow-hidden.shadow-sm.text-center.h-100
              img(src="@/assets/curso/temas/t2/11.png" alt="")
              .p-4
                h4 Modernización
                p.mb-0 Pueden usarse tecnologías, pero la ley exige que el documento conserve sus cualidades.
        p(data-aos="fade") En este sentido, el artículo 19 de la ley admite administrar archivos con medios técnicos, electrónicos o telemáticos si los documentos se organizan archivísticamente y se hacen estudios técnicos de conservación, y reconoce a las reproducciones el valor del original cuando se garantiza su autenticidad, integridad e inalterabilidad.

      .p-4.mb-4.fondo-azul.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Tener en cuenta
            p Un documento de archivo no se define por su formato sino por su función: registra una actuación. Un correo, un PDF firmado y un acta en papel pueden ser documentos de archivo si dejan constancia de una actuación del despacho.

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Actuaciones que requieren respaldo documental

      .row.align-items-center.g-3.mb-4(data-aos="fade")
        .col-auto.d-none.d-md-block
          img.icono-lectura(src="@/assets/curso/temas/t2/12.svg" alt="")
        .col
          p Una actuación es cualquier acto del despacho o de las partes que produce efectos en el trámite: recibir un memorial, notificar, proferir una providencia, incorporar un anexo, trasladar una pieza. Requiere respaldo toda actuación de la que dependa una decisión o un derecho, o cuya ocurrencia pueda ser cuestionada. El respaldo no es solo el documento que contiene la actuación, ya que también incluye el registro que acredita que ocurrió (recepción, incorporación, responsable, fecha).
          p.mb-0 El procedimiento para determinar el respaldo de una actuación tiene cinco pasos y se aplica a una actuación a la vez:

      .franja.franja-pasos.py-5.mb-5(data-aos="fade")
        PasosB.color-acento-contenido.rounded-4.p-2.p-md-4

          .row.justify-content-center.align-items-center.g-3.p-3(titulo="Paso 1. Nombrar la actuación")
            .col-md-6
              h4 Paso 1. Nombrar la actuación
              p.mb-0 Se nombra con un verbo y un objeto, por ejemplo, se incorporó el memorial del 12/03/2024.
            .col-10.col-md-5
              img(src="@/assets/curso/temas/t2/13.png" alt="")

          .row.justify-content-center.align-items-center.g-3.p-3(titulo="Paso 2. Identificar el documento")
            .col-md-6
              h4 Paso 2. Identificar el documento
              p.mb-0 Se identifica el documento que contiene la actuación y su ubicación (carpeta, folio o archivo electrónico).
            .col-10.col-md-5
              img(src="@/assets/curso/temas/t2/14.png" alt="")

          .row.justify-content-center.align-items-center.g-3.p-3(titulo="Paso 3. Identificar el registro")
            .col-md-6
              h4 Paso 3. Identificar el registro
              p.mb-0 Se identifica el registro que acredita su ocurrencia, como la recepción, la constancia de envío, el historial de incorporación o la anotación en el sistema.
            .col-10.col-md-5
              img(src="@/assets/curso/temas/t2/15.png" alt="")

          .row.justify-content-center.align-items-center.g-3.p-3(titulo="Paso 4. Contrastar")
            .col-md-6
              h4 Paso 4. Contrastar
              p.mb-0 Se contrasta el documento con el registro y se comprueba si coinciden la fecha, el responsable y el contenido.
            .col-10.col-md-5
              img(src="@/assets/curso/temas/t2/16.png" alt="")

          .row.justify-content-center.align-items-center.g-3.p-3(titulo="Paso 5. Anotar el resultado")
            .col-md-6
              h4 Paso 5. Anotar el resultado
              p.mb-0 Se anota con una de tres fórmulas, respaldada, respaldada con reservas (falta un dato) o sin respaldo (no se encontró soporte).
            .col-10.col-md-5
              img(src="@/assets/curso/temas/t2/17.png" alt="")

      p(data-aos="fade") La siguiente tabla presenta el resultado inicial de aplicar este procedimiento a las actuaciones de EJ-047.

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-6")
          strong= 'Tabla 6. '
          | Respaldo de las actuaciones de EJ-047
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-6")
          table(aria-labelledby="tabla-6")
            thead
              tr
                th(scope="col") Actuación en EJ-047
                th(scope="col") Documento
                th(scope="col") Registro de respaldo
                th(scope="col") Resultado inicial
            tbody
              tr
                td Incorporación de la versión B del memorial
                td Pieza 06
                td No hay constancia de quién la incorporó
                td Sin respaldo del registro
              tr
                td Recepción de la providencia del 18/04/2024
                td Pieza 07
                td No hay registro de recepción
                td Respaldada con reservas
              tr
                td Presentación del memorial del 12/03/2024
                td Pieza 05
                td Aparece en el índice con la misma fecha
                td Respaldada con reservas, hasta resolver la versión B
              tr
                td Producción del informe técnico
                td Pieza 09
                td Solo en cuenta personal
                td Respaldada con reservas

      p(data-aos="fade") #[strong Razonamiento modelado.] El especialista no escribe la versión B es falsa. Escribe: La incorporación de la versión B no cuenta con constancia de responsable; se solicita el registro del sistema. La primera frase afirma lo que no puede probarse; la segunda describe lo registrado y fija el control pendiente.

      .p-4.mb-4.fondo-rosa.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Error frecuente
            p #[strong Error:] dar por respaldada una actuación porque el documento existe. #[strong Consecuencia:] se decide sobre una pieza cuya procedencia no se conoce. #[strong Detección:] preguntar qué registro, distinto del propio documento, acredita que la actuación ocurrió. #[strong Prevención:] exigir siempre el par documento y registro.

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Respaldo en soportes físicos y electrónicos

      .row.align-items-center.g-3.mb-4(data-aos="fade")
        .col-auto.d-none.d-md-block
          img.icono-lectura(src="@/assets/curso/temas/t2/18.svg" alt="")
        .col
          p En un expediente híbrido como EJ-047, la misma actuación puede dejar rastros en dos soportes. Una demanda radicada en papel tiene sello de recibido y folios; una providencia electrónica tiene un archivo, una firma y un registro en el sistema. El respaldo se evalúa en cada soporte con la evidencia que le es propia, y las dos evidencias deben poder relacionarse entre sí.
          p.mb-0 La siguiente tabla compara la evidencia de respaldo que deja una actuación en cada soporte.

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-7")
          strong= 'Tabla 7. '
          | Evidencia de respaldo según el soporte
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-7")
          table(aria-labelledby="tabla-7")
            thead
              tr
                th(scope="col") Aspecto
                th(scope="col") Soporte físico
                th(scope="col") Soporte electrónico
            tbody
              tr
                td Prueba de recepción
                td Sello o constancia de recibido; libro de radicación
                td Mensaje de datos de recibido; registro del sistema con fecha y hora
              tr
                td Prueba de incorporación
                td Foliación y anotación en el índice
                td Registro de carga, metadatos de usuario y fecha; índice electrónico
              tr
                td Prueba de integridad
                td Folios completos, sin tachaduras sin explicar
                td Huella digital, firma verificable, historial de versiones
              tr
                td Riesgo característico
                td Extravío, desorden, sustitución de folios
                td Copia sin historial, versiones paralelas, almacenamiento personal

      .row.g-4.justify-content-center.mb-4.flex-lg-row-reverse(data-aos="fade")
        .d-flex.flex-column.col-lg-9
          p Cuando una actuación se documentó en un soporte y se registró solo en el otro, el respaldo queda con reservas hasta que se establezca la relación. Por ejemplo, la pieza 04 (contestación) está en papel y su registro de recepción está en el sistema; si fechas y radicación coinciden, la actuación queda respaldada; si no, se registra la diferencia y se solicita la constancia faltante.
          .p-4.mb-4.fondo-gris.aviso
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
              .col
                h4 Para recordar
                p Respaldar una actuación es demostrar, con al menos dos elementos independientes (el documento y un registro), que ocurrió, cuándo, quién la hizo y que lo conservado es lo que se produjo.
          p #[strong Práctica y transferencia.] Con la Tabla 1, el aprendiz aplica los cinco pasos a la providencia del 18/04/2024 y a la pieza 08. Después transfiere el método a otra situación, en la que un correo institucional comunica una decisión, pero se imprimió y solo se archivó la copia en papel. La pregunta es qué registro falta (el mensaje de datos original y su trazabilidad) y por qué la copia impresa, sola, deja la actuación con reservas.
        .col-9.col-md-6.col-lg-3
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t2/19.png" alt="")

      .franja.franja-arena
        Separador
        .titulo-segundo.color-acento-botones(id="t_2_3" data-aos="fade-left")
          h2 2.3 Trazabilidad e integridad documental

        .row.g-4.justify-content-center.mb-4(data-aos="fade")
          .d-flex.flex-column.col-lg-9
            .p-4.mb-4.fondo-rosa.rounded-3
              .row.align-items-center.g-3
                .col-auto.d-none.d-sm-block
                  img.icono-tema(src="@/assets/curso/temas/t2/20.svg" alt="")
                .col
                  p #[strong Situación de apertura.] El despacho sospecha que el índice de EJ-047 no refleja su contenido. Para comprobarlo hay que saber qué es un índice, qué es una referencia cruzada y qué atributos se comprometen cuando no coinciden con las piezas.
          .col-9.col-md-6.col-lg-3
            img.foto-tema.rounded-3(src="@/assets/curso/temas/t2/21.png" alt="")

        h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
          img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
          span Los cuatro atributos que se verifican

        p(data-aos="fade") La confiabilidad de un documento de archivo se diagnostica con cuatro condiciones, que se describen a continuación:
        .row.g-4.mb-5(data-aos="fade")
          .col-md-6.col-lg-3

            .tarjeta.tarjeta--blanca.overflow-hidden.shadow-sm.text-center.h-100
              img(src="@/assets/curso/temas/t2/22.png" alt="")
              .p-4
                h4 Autenticidad y procedencia
                p.mb-0 El documento es lo que dice ser y proviene de quien dice haberlo producido.
          .col-md-6.col-lg-3

            .tarjeta.tarjeta--blanca.overflow-hidden.shadow-sm.text-center.h-100
              img(src="@/assets/curso/temas/t2/23.png" alt="")
              .p-4
                h4 Integridad
                p.mb-0 El documento está completo y no fue alterado sin justificación.
          .col-md-6.col-lg-3

            .tarjeta.tarjeta--blanca.overflow-hidden.shadow-sm.text-center.h-100
              img(src="@/assets/curso/temas/t2/24.png" alt="")
              .p-4
                h4 Unidad
                p.mb-0 El documento pertenece a un conjunto y se conserva relacionado con las demás piezas del trámite.
          .col-md-6.col-lg-3

            .tarjeta.tarjeta--blanca.overflow-hidden.shadow-sm.text-center.h-100
              img(src="@/assets/curso/temas/t2/25.png" alt="")
              .p-4
                h4 Disponibilidad
                p.mb-0 El documento puede localizarse, abrirse y consultarse cuando se necesita.

      p(data-aos="fade") A estas condiciones se suma la trazabilidad, que es la capacidad de reconstruir con registros qué ocurrió con el documento y quién actuó. La siguiente figura representa los atributos que hacen confiable un expediente.
      figure.mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones
          strong= 'Figura 2. '
          | Atributos de un expediente confiable
        .fondo-claro.p-2.p-md-5.overflow-auto(tabindex="0" role="region" aria-label="Atributos de un expediente confiable")
          picture.d-block
            source(media="(max-width: 1199.98px)" srcset="@/assets/curso/temas/t2/26A.svg")
            img.diagrama.mx-auto(src="@/assets/curso/temas/t2/26.svg" alt="Esquema de cinco atributos de un expediente confiable. La autenticidad y la procedencia permiten confirmar su identidad y origen. La integridad exige que esté completo y sin alteraciones. La unidad vincula los documentos con su trámite, la disponibilidad permite localizarlos y abrirlos, y la trazabilidad permite reconstruir lo ocurrido.")

      .row.align-items-center.g-3.mb-4(data-aos="fade")
        .col-auto.d-none.d-md-block
          img.icono-lectura(src="@/assets/curso/temas/t2/27.svg" alt="")
        .col
          p.mb-0 El Protocolo para la gestión de documentos electrónicos de la Rama Judicial define estos atributos en su sección de conceptos y desarrolla, en su capítulo 7, cómo se conforma el expediente electrónico: producción, conformación, nomenclatura de archivos e integridad mediante foliado electrónico e índice electrónico. Como las versiones del Protocolo se actualizan, el aprendiz confirma la numeración en la versión vigente.

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Índice electrónico y referencia cruzada

      .row.g-4.justify-content-center.mb-4(data-aos="fade")
        .d-flex.flex-column.col-lg-9
          p El índice relaciona las piezas del expediente con datos que permiten localizarlas: número de orden, nombre, fecha, folios y ubicación. Es la herramienta con la que se comprueba la unidad. La referencia cruzada es, en términos archivísticos generales, la anotación que vincula una pieza con otra relacionada que está en otro lugar, de modo que ninguna se pierda cuando no están físicamente juntas. En los expedientes híbridos es especialmente útil, porque una pieza en papel puede remitir a su anexo electrónico y viceversa. El Protocolo trata el índice electrónico y su firma al cierre; los formatos institucionales de índice y de referencia cruzada se consultan en el sitio del Centro de Documentación Judicial.
          .p-4.mb-4.fondo-gris.aviso
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
              .col
                h4 Importante
                p Un índice que lista una pieza no prueba que la pieza exista, y una pieza almacenada no prueba que esté indexada. La verificación se hace en los dos sentidos: del índice a la carpeta y de la carpeta al índice.
        .col-9.col-md-6.col-lg-3
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t2/28.png" alt="")

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Procedimiento de cotejo entre índice y carpeta

      p(data-aos="fade") El cotejo entre el índice y la carpeta se realiza en cinco pasos, que protegen la evidencia antes de cualquier ajuste:
      .franja.franja-pasos.py-5.mb-5(data-aos="fade")
        PasosB.color-acento-contenido.rounded-4.p-2.p-md-4

          .row.justify-content-center.align-items-center.g-3.p-3(titulo="Paso 1. Conservar el índice")
            .col-md-6
              h4 Paso 1. Conservar el índice
              p.mb-0 Se conserva una copia del índice tal como se encontró, antes de cualquier ajuste.
            .col-10.col-md-5
              img(src="@/assets/curso/temas/t2/29.png" alt="")

          .row.justify-content-center.align-items-center.g-3.p-3(titulo="Paso 2. Recorrer el índice")
            .col-md-6
              h4 Paso 2. Recorrer el índice
              p.mb-0 Se comprueba que cada fila corresponde a una pieza localizable (nombre, fecha, folios o archivo).
            .col-10.col-md-5
              img(src="@/assets/curso/temas/t2/30.png" alt="")

          .row.justify-content-center.align-items-center.g-3.p-3(titulo="Paso 3. Recorrer la carpeta")
            .col-md-6
              h4 Paso 3. Recorrer la carpeta
              p.mb-0 Se recorre la carpeta física y electrónica y se comprueba que cada pieza aparece en el índice.
            .col-10.col-md-5
              img(src="@/assets/curso/temas/t2/31.png" alt="")

          .row.justify-content-center.align-items-center.g-3.p-3(titulo="Paso 4. Comparar datos")
            .col-md-6
              h4 Paso 4. Comparar datos
              p.mb-0 Se comparan la fecha, el número de folios o páginas, el soporte y el responsable.
            .col-10.col-md-5
              img(src="@/assets/curso/temas/t2/32.png" alt="")

          .row.justify-content-center.align-items-center.g-3.p-3(titulo="Paso 5. Registrar cada diferencia")
            .col-md-6
              h4 Paso 5. Registrar cada diferencia
              p.mb-0 Se registra con la fórmula el índice indica X; la pieza contiene Y; fuente Z.
            .col-10.col-md-5
              img(src="@/assets/curso/temas/t2/33.png" alt="")

      p(data-aos="fade") La siguiente tabla presenta el resultado del cotejo aplicado al expediente EJ-047.
      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-8")
          strong= 'Tabla 8. '
          | Resultado del cotejo de EJ-047
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-8")
          table(aria-labelledby="tabla-8")
            thead
              tr
                th(scope="col") Pieza
                th(scope="col") Índice dice
                th(scope="col") Se encuentra
                th(scope="col") Tipo de diferencia
            tbody
              tr
                td.text-center 05 y 06
                td Dos memoriales del 12/03/2024
                td Contenido distinto en cada versión
                td Duplicidad con contenido divergente
              tr
                td.text-center 08
                td No figura
                td Archivo cargado en la carpeta
                td Pieza no indexada
              tr
                td.text-center 09
                td Informe técnico, 6 pp.
                td Solo existe en cuenta personal
                td Pieza no disponible en el expediente
        figcaption.mt-2
          strong.me-1 Nota.
          | Caso ficticio con fines formativos.

      .row.g-4.justify-content-center.mb-4.flex-lg-row-reverse(data-aos="fade")
        .d-flex.flex-column.col-lg-9
          p #[strong Razonamiento modelado.] Un cotejo no concluye por sí solo. Si el índice no lista la pieza 08, hay tres explicaciones posibles: se omitió por error, se incorporó después del último índice firmado o pertenece a otro trámite. El especialista registra la diferencia y propone la prueba que permite elegir entre las tres explicaciones (historial de incorporación y fecha del último índice).
          .p-4.mb-4.fondo-rosa.rounded-3
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/t2/03.svg" alt="")
              .col
                h4 Error frecuente
                p #[strong Error:] actualizar el índice para que coincida con la carpeta. #[strong Consecuencia:] se borra la evidencia de que hubo una inconsistencia y se oculta quién omitió la pieza. #[strong Detección:] comparar la versión conservada del índice con la modificada. #[strong Prevención:] documentar la diferencia primero y regularizar después, con autorización y trazabilidad.
        .col-9.col-md-6.col-lg-3
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t2/34.png" alt="")

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Nombres de archivo, foliado y metadatos mínimos

      .row.align-items-center.g-3.mb-4(data-aos="fade")
        .col-auto.d-none.d-md-block
          img.icono-lectura(src="@/assets/curso/temas/t2/35.svg" alt="")
        .col
          p El Protocolo de la Rama Judicial fija reglas de nomenclatura y de integridad para los expedientes electrónicos: nombres de archivo breves (en la versión consultada, hasta 40 caracteres) que comienzan con la fecha en formato año, mes y día, foliado electrónico y un índice electrónico que se firma al cierre. Estas reglas tienen un efecto práctico en el diagnóstico, pues un nombre de archivo estandarizado permite detectar duplicados y reordenamientos con una simple ordenación alfabética, y un índice firmado fija el contenido del expediente en un momento determinado.
          p.mb-0 La siguiente tabla analiza algunos nombres de archivo hallados en el expediente y las dudas que generan.

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-9")
          strong= 'Tabla 9. '
          | Lectura de nombres de archivo
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-9")
          table(aria-labelledby="tabla-9")
            thead
              tr
                th(scope="col") Nombre hallado
                th(scope="col") Lectura
                th(scope="col") Duda que genera
            tbody
              tr
                td 20240312_Memorial.pdf
                td Memorial del 12/03/2024
                td Ninguna por sí sola
              tr
                td 20240312_Memorial_v2.pdf
                td Mismo memorial con sufijo de versión
                td ¿Quién y cuándo lo cargó? ¿El sufijo lo puso el sistema o una persona?
              tr
                td Informe final definitivo (2).pdf
                td Nombre sin fecha ni patrón
                td Copia manual; origen incierto
              tr
                td 20240418_Auto.pdf
                td Providencia del 18/04/2024
                td ¿Hay registro de recepción?
        figcaption.mt-2
          strong.me-1 Nota.
          | Caso ficticio con fines formativos.

      .row.g-4.justify-content-center.mb-4(data-aos="fade")
        .d-flex.flex-column.col-lg-9
          p Los metadatos mínimos que sostienen la trazabilidad son quién produjo o incorporó la pieza, cuándo, en qué trámite, con qué formato y con qué versión. El nombre del archivo es un metadato débil porque cualquiera puede editarlo; los metadatos que genera el sistema (usuario, fecha y hora de carga, historial) son más confiables, aunque tampoco son infalibles y deben contrastarse.
          .p-4.mb-4.fondo-claro.aviso
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
              .col
                h4 Tener en cuenta
                p Los patrones de nombres y el número de caracteres pueden cambiar entre versiones del Protocolo. Antes de exigirlos en una revisión, se confirma la versión vigente.
          p #[strong Práctica y transferencia.] El aprendiz elabora el cotejo de las piezas 01 a 09 en una tabla como la anterior. Luego lo transfiere a un expediente híbrido de 120 folios en papel y 35 documentos electrónicos cuyo índice solo lista los electrónicos. ¿Qué atributo se compromete y qué referencia cruzada resolvería la situación?
        .col-9.col-md-6.col-lg-3
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t2/36.png" alt="")

      Separador
      .titulo-segundo.color-acento-botones(id="t_2_4" data-aos="fade-left")
        h2 2.4 Ruta de verificación y regularización

      .row.align-items-center.bg-right.shadow.mb-5.mx-0.bg-izquierda.flex-lg-row-reverse(data-aos="fade")
        .col-lg-7.p-4.p-lg-5
          .row.align-items-center.g-3.flex-row-reverse
            .col-auto.d-none.d-md-block
              img.icono-tema(src="@/assets/curso/temas/t2/38.svg" alt="")
            .col
              p.mb-0
                strong.me-1 Situación de apertura.
                | Ante las cuatro incidencias de EJ-047, un compañero propone arreglarlo todo hoy: renombrar la versión B, agregar la pieza 08 al índice y subir una copia del informe. Ese orden de trabajo destruye evidencia, por lo que es necesario conocer el orden que la protege.
        .col-9.col-md-6.col-lg-5.mx-auto.align-self-end
          figure
            img.ilustracion-banner.mx-auto(src="@/assets/curso/temas/t2/37.svg" alt="")

      .row.align-items-center.g-3.mb-4.flex-row-reverse(data-aos="fade")
        .col-auto.d-none.d-md-block
          img.icono-lectura(src="@/assets/curso/temas/t2/39.svg" alt="")
        .col
          h4 	Conservar, verificar, cotejar, documentar
          p La ruta propuesta en este componente tiene cinco movimientos. Es un método de trabajo de autoría de este material, útil porque ordena lo que la práctica profesional ya exige, que es no alterar antes de entender y no decidir antes de documentar.
          p.mb-0 La siguiente figura presenta la ruta de verificación y regularización.

      figure.mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones
          strong= 'Figura 3. '
          | Ruta de verificación y regularización
        .fondo-claro.p-2.p-md-5.overflow-auto(tabindex="0" role="region" aria-label="Ruta de verificación y regularización")
          picture.d-block
            source(media="(max-width: 1199.98px)" srcset="@/assets/curso/temas/t2/40A.svg")
            img.diagrama.mx-auto(src="@/assets/curso/temas/t2/40.svg" alt="Diagrama de flujo con cinco pasos para verificar y regularizar un expediente. Se conservan las versiones y el estado inicial, se verifican el origen y los responsables, se cotejan el índice, los metadatos y los registros, se documentan los hallazgos y pendientes y se remite el caso con sus soportes para que se tome una decisión.")

      p(data-aos="fade") La siguiente tabla describe cada movimiento de la ruta, su producto y su criterio de cumplimiento.
      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-10")
          strong= 'Tabla 10. '
          | Movimientos de la ruta
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-10")
          table(aria-labelledby="tabla-10")
            thead
              tr
                th(scope="col") Movimiento
                th(scope="col") Qué se hace
                th(scope="col") Producto
                th(scope="col") Criterio de cumplimiento
            tbody
              tr
                td Conservar
                td Copiar y resguardar versiones y el índice tal como se hallaron; no renombrar ni mover
                td Copia de seguridad rotulada
                td Se puede demostrar el estado inicial
              tr
                td Verificar
                td Confirmar quién produjo o incorporó cada pieza y cuándo
                td Lista de responsables y eventos
                td Cada dato tiene fuente
              tr
                td Cotejar
                td Comparar índice, carpeta, metadatos y registros de ingreso
                td Tabla de diferencias
                td Cada diferencia indica fuente
              tr
                td Documentar
                td Redactar hallazgos, límites y controles pendientes
                td Informe de incidencias
                td Un tercero puede repetir la verificación
              tr
                td Elevar la decisión
                td Presentar al responsable las opciones con su soporte
                td Solicitud o reporte
                td La decisión corresponde a quien tiene la competencia

      .p-4.mb-4.fondo-azul.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Importante
            p El orden no es intercambiable. Documentar antes de cotejar produce informes con supuestos; elevar antes de documentar traslada una duda sin soporte; verificar antes de conservar puede modificar lo que se quería comprobar.

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Alerta, indicio, hallazgo y conclusión acreditada

      .row.align-items-center.g-3.mb-4(data-aos="fade")
        .col-auto.d-none.d-md-block
          img.icono-lectura(src="@/assets/curso/temas/t2/41.svg" alt="")
        .col
          p Para redactar sin exagerar, conviene graduar lo que se afirma. Esta escala es una propuesta de este material y no una categoría legal. En particular, indicio se usa aquí en sentido común y no como el medio de prueba del derecho procesal.
          p.mb-0 La siguiente figura representa la escala de lo que se afirma, desde la alerta hasta la conclusión acreditada.

      figure.mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones
          strong= 'Figura 4. '
          | Escala de lo que se afirma
        .fondo-claro.p-2.p-md-5.overflow-auto(tabindex="0" role="region" aria-label="Escala de lo que se afirma")
          picture.d-block
            source(media="(max-width: 1199.98px)" srcset="@/assets/curso/temas/t2/42A.svg")
            img.diagrama.mx-auto(src="@/assets/curso/temas/t2/42.svg" alt="Diagrama escalonado de cuatro niveles de afirmación. La alerta parte de una observación sin contrastar. El indicio aporta un dato verificado que admite otras explicaciones. El hallazgo acredita un hecho con soporte directo. La conclusión acreditada reúne los hallazgos y declara sus límites. Cada nivel exige mayor respaldo y responsabilidad.")

      p(data-aos="fade") La siguiente tabla detalla cada nivel de afirmación, con su requisito mínimo, la redacción apropiada y un ejemplo en EJ-047.
      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-11")
          strong= 'Tabla 11. '
          | Niveles de afirmación
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-11")
          table(aria-labelledby="tabla-11")
            thead
              tr
                th(scope="col") Nivel
                th(scope="col") Requisito mínimo
                th(scope="col") Redacción apropiada
                th(scope="col") Ejemplo en EJ-047
            tbody
              tr
                td Alerta
                td Un dato sin contraste
                td Se registra…, parece…
                td La pieza 07 no tiene constancia de recepción
              tr
                td Indicio
                td Dato verificado en una fuente, con alternativas abiertas
                td Es posible que…
                td La versión B tiene fecha de carga posterior a la del memorial
              tr
                td Hallazgo
                td Hecho comprobado con soporte directo
                td Se comprobó que…
                td La pieza 08 está en la carpeta y no figura en el índice
              tr
                td Conclusión acreditada
                td Hallazgos suficientes y límites declarados
                td Con base en…, se concluye que…, salvo…
                td El índice no refleja de forma completa el contenido electrónico

      p(data-aos="fade") #[strong Razonamiento modelado.] Un archivo con fecha de modificación posterior al cierre no prueba una alteración, porque la fecha puede cambiar por una copia, una conversión o un traslado. Es un indicio. Para elevarlo a hallazgo se necesita el historial del sistema o la comparación del contenido con una copia anterior.

      .p-4.mb-4.fondo-azul.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Error frecuente
            p Error: declarar auténtica la versión más reciente por su fecha, o eliminar la que parece sobrante. Consecuencia: se pierde la evidencia necesaria para saber cuál fue la presentada. Detección: preguntar qué registro, además de la fecha, respalda la elección. Prevención: conservar ambas versiones hasta que el responsable decida con soporte.

      .p-4.mb-4.fondo-arena.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Reflexione
            p ¿Qué pasaría con la credibilidad de un informe documental si mezclara alertas, indicios y hallazgos en un mismo párrafo sin distinguirlos?

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Redacción del informe de incidencias

      .row.g-4.justify-content-center.mb-4(data-aos="fade")
        .d-flex.flex-column.col-lg-9
          .p-4.mb-4.fondo-gris.rounded-3
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/t2/43.svg" alt="")
              .col
                p Documentar es escribir de manera que otra persona pueda repetir la verificación. El informe de incidencias tiene siete partes: identificación del expediente, alcance de la revisión, método usado, hallazgos, límites, pendientes y solicitud. Cada hallazgo se redacta con la misma fórmula, que indica qué se encontró, en qué fuente, con qué nivel de la escala y qué falta para elevarlo.
          p La siguiente tabla presenta, como ejemplo, el registro de la incidencia sobre la pieza 06.
        .col-9.col-md-6.col-lg-3
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t2/44.png" alt="")

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-12")
          strong= 'Tabla 12. '
          | Registro de una incidencia
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-12")
          table(aria-labelledby="tabla-12")
            thead
              tr
                th(scope="col") Campo
                th(scope="col") Registro de la incidencia sobre la pieza 06
            tbody
              tr
                th(scope="row") Expediente y pieza
                td EJ-047, pieza 06 (memorial, versión B)
              tr
                th(scope="row") Descripción
                td Existen dos archivos con el mismo nombre base y fecha, de contenido distinto
              tr
                th(scope="row") Fuente
                td Carpeta electrónica; índice, filas 05 y 06; huellas digitales de ambos archivos
              tr
                th(scope="row") Nivel
                td Hallazgo en cuanto a la duplicidad; indicio en cuanto a la fecha de carga
              tr
                th(scope="row") Condición comprometida
                td Autenticidad y procedencia; integridad
              tr
                th(scope="row") Límite
                td No se determinó cuál versión fue la presentada
              tr
                th(scope="row") Pendiente
                td Solicitar el historial de incorporación y la constancia de recibido del memorial
              tr
                th(scope="row") Responsable de decidir
                td Quien tenga la competencia sobre el expediente
        figcaption.mt-2
          strong.me-1 Nota.
          | Caso ficticio con fines formativos.

      .row.align-items-center.g-3.mb-4.flex-row-reverse(data-aos="fade")
        .col-auto.d-none.d-md-block
          img.icono-lectura(src="@/assets/curso/temas/t2/45.svg" alt="")
        .col
          p.mb-0 #[strong Contraejemplo.] La pieza 06 es una copia manipulada y debe eliminarse. La frase afirma una causa, atribuye una conducta y propone una acción irreversible sin ninguna fuente. El mismo hecho, bien registrado, ocupa una fila de la tabla anterior y deja la decisión a quien corresponde.

      .p-4.mb-4.fondo-rosa.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Reflexione
            p ¿Qué información necesitaría un tercero, que nunca abrió EJ-047, para repetir su verificación y llegar al mismo resultado?

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Regularización: corregir sin borrar la historia

      .row.g-4.justify-content-center.mb-4(data-aos="fade")
        .d-flex.flex-column.col-lg-9
          .p-4.mb-4.fondo-gris.rounded-3
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/t2/46.svg" alt="")
              .col
                p Regularizar es corregir una inconsistencia comprobada para que el expediente vuelva a ser coherente. La regularización viene después de documentar y siempre con autorización de quien tiene la competencia. Se hace dejando una huella, de modo que nadie pueda reconstruir el expediente solo con su versión corregida y desconocer que hubo un problema.
          p La siguiente tabla relaciona las inconsistencias comprobadas con la forma de regularizarlas y la huella que debe quedar.
        .col-9.col-md-6.col-lg-3
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t2/47.png" alt="")

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-13")
          strong= 'Tabla 13. '
          | Formas de regularización
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-13")
          table(aria-labelledby="tabla-13")
            thead
              tr
                th(scope="col") Inconsistencia comprobada
                th(scope="col") Forma de regularizar
                th(scope="col") Huella que debe quedar
            tbody
              tr
                td Pieza almacenada y no indexada
                td Incorporarla al índice mediante una nueva versión del índice, con la fecha de la corrección
                td Índice anterior conservado; constancia de quién autorizó y cuándo
              tr
                td Versión duplicada con contenido distinto
                td Mantener ambas, identificadas, y anotar cuál se acredita como la presentada una vez verificado el historial
                td Ambas versiones; acta o nota de decisión
              tr
                td Documento solo en cuenta personal
                td Trasladarlo al repositorio institucional con constancia de procedencia
                td Registro del traslado; huella antes y después
              tr
                td Providencia sin registro de recepción
                td Dejar constancia posterior de la recepción, con la fecha real de la constancia
                td Nota que indica que es posterior y sus fuentes

      .p-4.mb-4.fondo-azul.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Importante
            p Una constancia posterior no se fecha con la fecha de los hechos: se fecha con el día en que se emite y se refiere a los hechos. Fingir que el registro existía desde antes convierte una irregularidad corregible en una falsedad.

      .row.align-items-center.g-3.mb-4(data-aos="fade")
        .col-auto.d-none.d-md-block
          img.icono-lectura(src="@/assets/curso/temas/t2/48.svg" alt="")
        .col
          p.mb-0 #[strong Práctica y transferencia.] El aprendiz clasifica seis anotaciones sobre EJ-047 en alerta, indicio, hallazgo o conclusión y redacta una conclusión con límites. Luego transfiere la escala a una nota de un servidor que dice el expediente se perdió. ¿Qué nivel tiene y qué verificaría para elevarla?

      Separador
      .titulo-segundo.color-acento-botones(id="t_2_5" data-aos="fade-left")
        h2 2.5 Evidencia digital y verificación humana

      .row.align-items-center.bg-right.shadow.mb-5.mx-0.bg-izquierda.flex-lg-row-reverse(data-aos="fade")
        .col-lg-7.p-4.p-lg-5
          .row.align-items-center.g-3.flex-row-reverse
            .col-auto.d-none.d-md-block
              img.icono-tema(src="@/assets/curso/temas/t2/50.svg" alt="")
            .col
              p.mb-0
                strong.me-1 Situación de apertura.
                | Una herramienta de IA simulada recibe la descripción de las piezas de EJ-047 y responde: el expediente fue manipulado el 14 de abril; la versión B es la auténtica. No cita ninguna fuente. Frente a una respuesta así, es necesario saber valorar la evidencia digital y revisar la conclusión.
        .col-9.col-md-6.col-lg-5.mx-auto.align-self-end
          figure
            img.ilustracion-banner.mx-auto(src="@/assets/curso/temas/t2/49.svg" alt="")

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Mensaje de datos y evidencia digital: Ley 527 de 1999

      p(data-aos="fade") La #[a(href="https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=4276" target="_blank" rel="noopener noreferrer") Ley 527 de 1999] regula el mensaje de datos y su valor como prueba. Sus artículos más relevantes para este componente se explican a continuación:
      .row.align-items-center.mb-4(data-aos="fade")
        .col-lg-3.d-none.d-lg-block
          img(src="@/assets/curso/temas/t2/51.png" alt="")
        .col-lg-9
          AcordionA(tipo="a" clase-tarjeta="tarjeta")
            div(titulo="Definición (artículo 2)")
              p.mb-0 El mensaje de datos es la información generada, enviada, recibida, almacenada o comunicada por medios electrónicos, ópticos o similares.
            div(titulo="Efectos jurídicos (artículo 5)")
              p.mb-0 La ley reconoce efectos jurídicos a los mensajes de datos.
            div(titulo="Original e integridad (artículos 8 y 9)")
              p.mb-0 Regula cuándo el mensaje de datos satisface los requisitos de original y de integridad. La integridad se refiere a que la información se haya conservado completa e inalterada, salvo cambios propios del proceso de comunicación.
            div(titulo="Valor probatorio (artículos 10 y 11)")
              p.mb-0 Los mensajes de datos se admiten como medios de prueba. Al valorarlos se atiende a la confiabilidad de la forma en que se generaron, archivaron o comunicaron, a la confiabilidad de la forma en que se conservó su integridad, a la forma en que se identifica al iniciador y a otros factores pertinentes.
            div(titulo="Conservación (artículo 12)")
              p.mb-0 Para conservarlos, la información debe ser accesible para consulta posterior, mantenerse en el formato en que se generó o en uno que reproduzca con exactitud lo generado, y conservar los datos que permiten determinar origen, destino, fecha y hora.

      p(data-aos="fade") La consecuencia práctica es que la evidencia digital se valora por la confianza que inspiran su generación, su conservación y su identificación, y no por su apariencia. Un PDF nítido no es, por ser nítido, más confiable que uno borroso.

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Verificación técnica básica: la huella digital

      p(data-aos="fade") A continuación, se presenta un video sobre la huella digital (hash) como verificación técnica básica de la integridad de los archivos de un expediente judicial.
      .row.justify-content-center.align-items-center.mb-5(data-aos="fade")
        .col-lg-12
          figure
            .video.tarjeta.overflow-hidden
              iframe(loading="lazy" width="560" height="315" src="https://www.youtube.com/embed/YHHe7C-Z2Zk?si=C0mj1z6hHxHSD0yZ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Instrucción auditable y revisión crítica de la IA

      .row.g-4.justify-content-center.mb-4(data-aos="fade")
        .d-flex.flex-column.col-lg-9
          .p-4.mb-4.fondo-gris.rounded-3
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/t2/52.svg" alt="")
              .col
                p Una instrucción auditable es la que se redacta de modo que su salida pueda verificarse. Los lineamientos para el uso de la inteligencia artificial en la Rama Judicial (Acuerdo PCSJA24-12243 de 2024) insisten en el control humano y en informar el uso, y la Sentencia T-323 de 2024 de la Corte Constitucional reforzó los deberes de transparencia, verificación y control humano. Además, la evidencia empírica advierte que incluso herramientas jurídicas especializadas incurren en errores de fabricación de contenido en una proporción relevante de las consultas (Magesh et al., 2025). De ahí la necesidad de instrucciones y revisiones disciplinadas.
          p Una instrucción auditable incluye cinco elementos (propuesta de este material):
        .col-9.col-md-6.col-lg-3
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t2/53.png" alt="")

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-14")
          strong= 'Tabla 14. '
          | Elementos de una instrucción auditable
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-14")
          table(aria-labelledby="tabla-14")
            thead
              tr
                th(scope="col") Elemento
                th(scope="col") Qué exige
                th(scope="col") Ejemplo para EJ-047
            tbody
              tr
                td Fuentes
                td Citar el archivo, la fila o el folio de cada afirmación
                td Indica el archivo y la fila del índice en que se apoya cada diferencia
              tr
                td Salida verificable
                td Pedir resultados en tabla, con campos comprobables
                td Entrega una tabla con pieza, dato del índice, dato encontrado y fuente
              tr
                td Límites
                td Declarar qué no se revisa y qué no se puede concluir
                td No concluyas sobre alteración ni autenticidad; solo reporta diferencias
              tr
                td Incertidumbre
                td Pedir que marque lo no comprobable
                td Marca como no verificable lo que no esté en los datos entregados
              tr
                td Protección de datos
                td Anonimizar y no entregar información reservada
                td Sustituir nombres y radicados por códigos antes de usar la herramienta

      .row.align-items-center.g-3.mb-4(data-aos="fade")
        .col-auto.d-none.d-md-block
          img.icono-lectura(src="@/assets/curso/temas/t2/54.svg" alt="")
        .col
          p.mb-0 La revisión crítica se aplica a cada afirmación de la herramienta con cuatro preguntas: ¿en qué fuente se apoya?, ¿puedo abrirla y comprobarla?, ¿hay una explicación alternativa?, ¿qué nivel de la escala le corresponde? En el caso de apertura, manipulado el 14 de abril no cita fuente (alerta) y la versión B es la auténtica contradice el principio de no decidir por la fecha, por lo que ambas se registran como no verificadas y no entran al informe como hechos.

      .p-4.mb-4.fondo-rosa.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Error frecuente
            ul.lista-ul.mb-0
              li
                i.fas.fa-arrow-circle-right
                | #[strong Error:] copiar al informe la conclusión de la herramienta porque suena técnica.
              li
                i.fas.fa-arrow-circle-right
                | #[strong Consecuencia:] el informe afirma lo que nadie comprobó y compromete la responsabilidad de quien lo firma.
              li
                i.fas.fa-arrow-circle-right
                | #[strong Detección:] buscar la fuente de cada frase.
              li
                i.fas.fa-arrow-circle-right
                | #[strong Prevención:] usar la IA para proponer qué revisar, no para decidir qué es cierto.

      .p-4.mb-4.fondo-azul.aviso(data-aos="fade")
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/icon_bell.png" alt="")
          .col
            h4 Para recordar
            p La IA propone, el registro comprueba, el servidor decide. La responsabilidad por la decisión documental no se delega.

      h3.titulo-tercero.d-flex.align-items-center(data-aos="fade-left")
        img(src="@/assets/curso/temas/Icono_Titulo_Tercer_Nivel.png" alt="")
        span Registro del uso de la IA y cierre del diagnóstico

      .row.g-4.justify-content-center.mb-4(data-aos="fade")
        .d-flex.flex-column.col-lg-9
          .p-4.mb-4.fondo-gris.rounded-3
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/t2/55.svg" alt="")
              .col
                p Cuando una herramienta de IA participa en una verificación, el informe lo declara: qué herramienta, con qué fecha, qué insumos se entregaron (siempre anonimizados), qué instrucción se dio y qué afirmaciones se verificaron y cuáles se descartaron. Esa transparencia coincide con lo que los lineamientos institucionales piden sobre informar el uso de la IA y permite que el responsable evalúe el peso de cada conclusión.
          p La siguiente tabla ilustra cómo se revisa cada afirmación de un asistente antes de incorporarla al informe.
        .col-9.col-md-6.col-lg-3
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t2/56.png" alt="")

      .mb-5(data-aos="fade")
        .titulo-sexto.color-acento-botones.mb-3(id="tabla-15")
          strong= 'Tabla 15. '
          | Revisión de una respuesta automatizada
        .tabla-a(tabindex="0" role="region" aria-labelledby="tabla-15")
          table(aria-labelledby="tabla-15")
            thead
              tr
                th(scope="col") Afirmación del asistente
                th(scope="col") Fuente citada
                th(scope="col") Comprobación
                th(scope="col") Tratamiento
            tbody
              tr
                td La pieza 08 no figura en el índice
                td Índice, filas 01-09
                td Se recorrió el índice: no está
                td Hallazgo
              tr
                td La pieza 09 pesa 2 MB
                td Ninguna
                td No hay dato en lo entregado
                td Descartar
              tr
                td La versión B es posterior a la A
                td Nombre de archivo
                td El nombre no prueba fecha
                td Indicio; verificar historial
              tr
                td El expediente fue manipulado
                td Ninguna
                td Sin soporte
                td Descartar; no incluir en el informe
        figcaption.mt-2
          strong.me-1 Nota.
          | Caso ficticio con fines formativos.

      .row.g-4.justify-content-center.mb-4.flex-lg-row-reverse(data-aos="fade")
        .d-flex.flex-column.col-lg-9
          .p-4.mb-4.fondo-rosa.rounded-3
            .row.align-items-center.g-3
              .col-auto.d-none.d-sm-block
                img.icono-tema(src="@/assets/curso/temas/t2/58.svg" alt="")
              .col
                p Con esa revisión se cierra el diagnóstico de EJ-047, con cuatro incidencias registradas, dos hallazgos y dos indicios, ninguna conclusión de alteración y una lista de constancias por solicitar. El diagnóstico no resuelve el problema, pero entrega a la siguiente fase el insumo que necesita para organizar sin destruir evidencia.
          p #[strong Práctica y transferencia.] El aprendiz redacta una instrucción auditable para cotejar el índice con la carpeta de EJ-047 y revisa una respuesta simulada con dos afirmaciones correctas y dos sin fuente. Luego transfiere el método a un resumen automático de una cadena de correos que omitió un adjunto. ¿Qué pregunta de las cuatro lo habría detectado?
        .col-9.col-md-6.col-lg-3
          img.foto-tema.rounded-3(src="@/assets/curso/temas/t2/57.png" alt="")
</template>

<script>
export default {
  name: 'Tema2',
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
