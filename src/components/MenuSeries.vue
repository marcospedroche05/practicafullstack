<template>
  <div>
    <nav class="navbar navbar-expand-sm bg-dark navbar-dark">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">Stranger Things</a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#collapsibleNavbar"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="collapsibleNavbar">
          <ul class="navbar-nav">
            <li class="nav-item">
              <router-link class="nav-link" to="/">Home</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/nuevopersonaje">Nuevo personaje</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/modificarpersonaje">Modificar personaje</router-link>
            </li>
            <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                >Series</a
              >
              <ul class="dropdown-menu">
                <li v-for="serie in series" :key="serie">
                    <router-link class="dropdown-item" :to="'/serie/' + serie.idSerie">{{ serie.nombre }}</router-link>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </div>
  <router-view></router-view>
</template>

<script>
import ServiceSeries from '@/services/ServiceSeries';
const service = new ServiceSeries();
export default {
  name: "MenuSeries",
  data(){
    return {
        series: []
    }
  },
  mounted(){
    service.getSeries().then(result => {
        this.series = result;
    })
  }
};
</script>

<style>
</style>