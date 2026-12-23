<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 1
        h1 Titulo de primer nivel

      .row.align-items-center.bg-right.mb-4
        .col-lg-7.mb-4.mb-lg-0.p-5.p-lg-5.pb-0
          P.mb-0 Un despacho judicial debe continuar la gestión de un proceso cuyo expediente, identificado como EJ-047, reúne documentos físicos y electrónicos con inconsistencias de organización, integridad y trazabilidad. El aprendiz asume el rol de servidor de la Rama Judicial responsable de apoyar la gestión documental. Para ello, evalúa las inconsistencias, contrasta la información, determina las acciones que permiten recuperar la confiabilidad del expediente y utiliza la inteligencia artificial como apoyo, sin sustituir su criterio profesional. Al final decide, con argumentos verificables, si el expediente cuenta con condiciones documentales suficientes para continuar su trámite o si requiere correcciones y reportes previos.   
        .col-lg-5
          figure
            img(src="@/assets/curso/temas/t1/01.svg", alt="")

</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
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
