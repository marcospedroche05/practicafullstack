<template>
  <div class="p-5 d-flex flex-column align-items-center">
    <h1 class="text-primary fw-bolder">Personaje y series</h1><br/>
    <form class="w-50" v-on:submit.prevent="actualizar()">
        <label>Seleccione una serie: </label><br/>
        <select  v-model="idSerie" class="form-control">
            <option v-for="serie in series" :key="serie" :value="serie.idSerie">{{ serie.nombre }}</option>
        </select><br/>
        <label>Seleccione un personaje: </label><br/>
        <select  v-model="idPersonaje" class="form-control">
            <option v-for="personaje in personajes" :key="personaje" :value="personaje.idPersonaje">{{ personaje.nombre }}</option>
        </select><br/>
        <button class="btn btn-info text-light">Guardar cambios</button>
    </form>
  </div>
</template>

<script>
import Swal from 'sweetalert2';
import ServiceSeries from '@/services/ServiceSeries';
const service = new ServiceSeries();
export default {
    name: "ModificarPersonaje",
    data(){
        return{
            series: [],
            personajes: [],
            idSerie: 0,
            idPersonaje: 0
        }
    },
    mounted(){
        service.getSeries().then(result => {
            this.series = result
        })
        service.getAllPersonajes().then(result => {
            this.personajes = result
        })
    }, methods: {
        actualizar(){
            Swal.fire({
                title: "Atencion!",
                text: "Estás apunto de modificar un personaje",
                icon: "warning",
                confirmButtonColor: "red",
                confirmButtonText: "Modificar",
                showCancelButton: true,
                cancelButtonText: "Cancelar cambios",
            }).then(result => {
                if(result.isConfirmed){
                    service.updatePersonaje(this.idPersonaje, this.idSerie).then(result => {
                        console.log(result);
                        Swal.fire({
                            title: "¡Hecho!",
                            text: "Modificado correctamente",
                            icon: "success",
                            confirmButtonColor: "green",
                            confirmButtonText: "OK"
                        }).then(result => {
                            if(result.isConfirmed)
                                this.$router.push("/personajes/" + this.idSerie);
                        })
                    })
                }
            })

        }
        
    }
}
</script>

<style>

</style>