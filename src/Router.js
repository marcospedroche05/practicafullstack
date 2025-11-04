import { createRouter, createWebHistory } from "vue-router";
import HomeComponent from "./components/HomeComponent.vue";
import SerieComponent from "./components/SerieComponent.vue";
import PersonajesComponent from "./components/PersonajesComponent.vue";
import NuevoPersonaje from "./components/NuevoPersonaje.vue";
import ModificarPersonaje from "./components/ModificarPersonaje.vue";

const myRoutes = [
    {path: "/", component: HomeComponent},
    {path: "/serie/:idserie", component: SerieComponent},
    {path: "/personajes/:idserie", component: PersonajesComponent},
    {path: "/nuevopersonaje", component: NuevoPersonaje},
    {path: "/modificarpersonaje", component: ModificarPersonaje}
]

const router = createRouter({
    history: createWebHistory(),
    routes: myRoutes
})
export default router