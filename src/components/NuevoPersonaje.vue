<template>
  <div class="p-5 d-flex flex-column align-items-center">
    <h1 class="text-primary fw-bolder">Nuevo personaje</h1>
    <br />
    <form class="w-50" v-on:submit.prevent="insertar()">
      <label>Nombre: </label><br />
      <input
        type="text"
        v-model="personaje.nombre"
        class="form-control"
      /><br />
      <label>Imagen: </label><br />
      <input
        type="text"
        v-model="personaje.imagen"
        class="form-control"
      /><br />
      <label>Serie: </label><br />
      <select v-model="personaje.idSerie" class="form-control">
        <option v-for="serie in series" :key="serie" :value="serie.idSerie">
          {{ serie.nombre }}
        </option></select
      ><br />
      <button class="btn btn-success text-light">Insertar personaje</button>
    </form>
  </div>
</template>

<script>
import Swal from "sweetalert2";
import ServiceSeries from "@/services/ServiceSeries";
const service = new ServiceSeries();
export default {
  name: "NuevoPersonaje",
  data() {
    return {
      personaje: {
        idPersonaje: 0,
        nombre: "",
        imagen: "",
        idSerie: 0,
      },
      series: [],
    };
  },
  mounted() {
    service.getSeries().then((result) => {
      this.series = result;
    });
  },
  methods: {
    insertar() {
      Swal.fire({
        title: "¡Un momento!",
        text: "¿Quieres crear el personaje?",
        icon: "question",
        confirmButtonText: "Insertar",
        confirmButtonColor: "green",
        showCancelButton: true,
        cancelButtonColor: "red",
        cancelButtonText: "Cancelar",
      })
      .then(result => {
        if(result.isConfirmed){
            service.postPersonaje(this.personaje).then(result => {
                console.log(result);
                Swal.fire({
                    title: "¡Hecho!",
                    text: "Personaje creado correctamente",
                    icon: "success",
                    confirmButtonText: "OK",
                    confirmButtonColor: "green",
                }).then(result => {
                    if(result.isConfirmed)
                        this.$router.push("/personajes/" + this.personaje.idSerie)
                })
            })
        }
      })
    },
  },
};
</script>

<style>
</style>