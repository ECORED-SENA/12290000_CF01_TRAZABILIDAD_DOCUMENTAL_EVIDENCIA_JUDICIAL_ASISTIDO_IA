<template lang="pug">
  .curso-main-container.introduccion.expediente.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-botones
        .titulo-principal__numero
          span
            i.fas.fa-info(aria-hidden="true")
        h1 Introducción

      .row.g-4.justify-content-center.align-items-center.align-items-xl-end.mb-4
        .col-12
          p.mb-0 Un expediente judicial es la memoria organizada de un trámite. Cuando esa memoria se altera, se pierde o no puede demostrarse, las decisiones que se apoyan en ella quedan frágiles, porque nadie puede asegurar qué se presentó, quién lo incorporó ni si lo que hoy se lee es lo que se radicó. Por eso, la confiabilidad de un expediente no es una cuestión de apariencia ordenada, sino de evidencia verificable sobre su procedencia, su integridad, su unidad y su trazabilidad.
        .col-6.col-md-4.col-lg-3
          img(src="@/assets/curso/temas/intro/01.png" alt="")
        .col-12.col-xl-9.introduccion__contenido
          p.col-md-8.col-lg-9.col-xl-12.mb-4.mb-md-0.mb-xl-4 Este componente se desarrolla sobre un único caso de práctica, el expediente EJ-047, que reúne documentos físicos y electrónicos con inconsistencias. El recorrido tiene dos partes.

          .col-12
            .row.g-0.fondo-arena.shadow
              .col-md-6.align-self-center.p-4
                ul.lista-ul.mb-0
                  li.d-flex
                    i.fas.fa-arrow-circle-right(aria-hidden="true")
                    | La primera enseña a diagnosticar qué actuaciones exigen respaldo, qué condiciones se comprometen cuando algo falla, cómo se ordena una ruta de verificación que protege la evidencia y cómo se revisan las conclusiones de una herramienta de inteligencia artificial.
                  li.d-flex.mb-0
                    i.fas.fa-arrow-circle-right(aria-hidden="true")
                    | La segunda enseña a organizar, es decir, cómo determinar a qué función y a qué serie pertenece cada pieza, cómo se leen los instrumentos archivísticos y cómo se deja constancia de lo pendiente antes de modificar cualquier cosa.
              .col-md-6.overflow-hidden
                img.foto-tema(src="@/assets/curso/temas/intro/02.png" alt="Una servidora judicial coteja el expediente EJ-047 con un documento electrónico.")

      .p-4.mb-4.fondo-azul.rounded-3
        .row.align-items-center.g-3
          .col-auto.d-none.d-sm-block
            img.icono-tema(src="@/assets/curso/temas/intro/03.svg" alt="")
          .col
            p Los contenidos incluyen conceptos, criterios de decisión, procedimientos, ejemplos, errores frecuentes y cápsulas de apoyo (importante, tener en cuenta, reflexione). Todos los datos del caso son ficticios y se construyeron solo con fines formativos. Las herramientas de inteligencia artificial se tratan como apoyo para explorar y ordenar información, nunca como autoridad, pues la decisión documental y su responsabilidad son siempre humanas.
</template>

<script>
export default {
  name: 'Introduccion',
}
</script>

<style lang="sass" scoped>
.introduccion
  .container
    background: linear-gradient($white 4%, #e3d6ce 75%, $white)
  .foto-tema
    // El PNG incluye un margen transparente alrededor de la foto.
    transform: translateY(1%) scale(1.16)
  @media (min-width: $bp-min-md) and (max-width: 1199.98px)
    .introduccion__contenido
      display: contents
      > *
        padding-inline: calc(var(--bs-gutter-x) / 2)
        margin-top: var(--bs-gutter-y)
</style>
