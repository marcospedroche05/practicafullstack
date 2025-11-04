<template>
  <div>
    <router-link class="btn btn-danger text-light" :to="'/serie/' + this.idSerie">Volver</router-link>
    <table class="table table-dark">
        <thead>
            <tr>
                <th>Personaje</th>
                <th>Imagen</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="pj in personajes" :key="pj">
                <td>{{ pj.nombre }}</td>
                <td><img :src="pj.imagen" width="150px"/></td>
            </tr>
        </tbody>
    </table>
  </div>
</template>

<script>
import ServiceSeries from '@/services/ServiceSeries';
const service = new ServiceSeries();
export default {
    name: "PersonajesComponent",
    data(){
        return {
            personajes: [],
            idSerie: 0
        }
    },
    mounted(){
        this.idSerie = this.$route.params.idserie;
        service.getPersonajes(this.idSerie).then(result => {
            this.personajes = result
        })
    }
}
</script>

<style>

</style>