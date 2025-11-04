import Global from "@/Global";
import axios from "axios";

export default class ServiceSeries {
    getSeries(){
        return new Promise(function(resolve){
            var request = "api/Series";
            var url = Global.urlPersonajes + request;
            axios.get(url).then(response => {
                resolve(response.data)
            })
        })
    }
    getSerie(id){
        return new Promise(function(resolve) {
            var request = "api/Series/" + id;
            var url = Global.urlPersonajes + request;
            const data = fetch(url).then(response => response.json())
            resolve(data)
        })
    }
    getPersonajes(idSerie){
        return new Promise(function(resolve) {
            var request = "api/Series/PersonajesSerie/" + idSerie;
            var url = Global.urlPersonajes + request;
            axios.get(url).then(response => {
                resolve(response.data)
            })
        })
    }
    postPersonaje(personaje){
        return new Promise(function(resolve){
            var request = "api/Personajes";
            var url = Global.urlPersonajes + request;
            axios.post(url, personaje).then(response => {
                resolve(response)
            })
        })
    }
    getAllPersonajes(){
        return new Promise(function(resolve){
            var request = "api/Personajes";
            var url = Global.urlPersonajes + request;
            axios.get(url).then(response => {
                resolve(response.data)
            })
        })
    }
    updatePersonaje(idPersonaje, idSerie){
        return new Promise(function(resolve){
            var request = "api/Personajes/" + idPersonaje + "/" + idSerie;
            var url = Global.urlPersonajes + request;
            axios.put(url).then(response => {
                resolve(response)
            })
        })
    }
}
