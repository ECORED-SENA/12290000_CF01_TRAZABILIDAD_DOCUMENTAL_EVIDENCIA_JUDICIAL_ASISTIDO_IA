<template lang="pug">
#app.app
  Header
  .contenedor-principal
    AsideMenu
    section.seccion-principal
      router-view
  BarraAvance
  Accesibilidad
</template>

<script>
export default {
  name: 'App',
  mounted() {
    this.$aos.init({
      offset: 40,
      duration: 400,
      easing: 'ease-out',
      once: true,
    })
  },
}
</script>

<style lang="sass"></style>
