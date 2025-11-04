<template>
  <div class="d-flex justify-content-center p-5">
    <div class="border border-1 border-secondary">
      <img :src="serie.imagen" width="250px" />
      <p class="fw-bold">{{ serie.nombre }}</p>
      <p>IMDB: {{ serie.puntuacion }}</p>
      <router-link class="btn btn-success w-100 text-light" :to="'/personajes/' + serie.idSerie"
        >Personajes</router-link
      >
    </div>
  </div>
</template>

<script>
import ServiceSeries from "@/services/ServiceSeries";
const service = new ServiceSeries();
export default {
  name: "SerieComponent",
  data() {
    return {
      serie: {},
    };
  },
  mounted() {
    var id = this.$route.params.idserie;
    service.getSerie(id).then((result) => {
      this.serie = result;
    });
  },
  watch: {
    "$route.params.idserie"(nextVal, oldVal) {
      console.log(nextVal, oldVal);
      var id = this.$route.params.idserie;
      service.getSerie(id).then((result) => {
        this.serie = result;
      });
    },
  },
};
</script>

<style>
</style>