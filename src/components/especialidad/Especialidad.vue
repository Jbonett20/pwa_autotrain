<template>
  <div>
    <v-row class="mx-auto" style="margin-bottom: -50px;margin-top: -41px;">
      <v-col cols="12" md="12">
        <v-img
          class="align-end text-white"
          src="@/assets/Logo_biblioteca.png"
          cover
          max-height="176"
          contain
          :aspect-ratio="16/9"
        >
        </v-img>
      </v-col>
    </v-row>
   <!-- Tarjetas con título, imágenes y especialidades -->
   <v-row class="mx-auto" style="margin-bottom: -50px; margin-top: -41px;">
      <v-col v-for="el in datos" :key="el.specialty_id" cols="12" md="6">
        <v-card variant="outlined" class="text-center mb-4">
          <v-card-title class="black--text">{{ el.specialty }}</v-card-title>
          <v-row class="mt-1">
            <v-col cols="6">
              <v-img :src="el.tipo === 1 ? require('@/assets/iconos/archivo.png') : null" class="logo" @click="mostrarAlerta(el.tipo)"></v-img>
            </v-col>
             <v-col cols="6">
              <v-img :src="el.tipo === 2 ? require('@/assets/iconos/video.png') :null " class="logo" @click="mostrarAlerta(el.tipo)"></v-img>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import Vue from 'vue'
import Especialidad from '@/services/Especialidad'
import axios from '@/utils/axios'
export default Vue.extend({
  name: 'EspecialidadUsuario',
  data () {
    return {
      loading: false,
      datos: [],
      especialidadServices: {}
    }
  },
  async mounted () {
    this.getData()
  },
  methods: {
    async getData () {
      try {
        this.especialidadServices = new Especialidad(axios)
        const { data } = await this.especialidadServices.listar()
        console.log(data)
        this.datos = data
        console.log(this.datos)
      } catch (error) {
        console.log('error categoria')
        console.log(JSON.parse(error.message).error)
      }
    },
    async mostrarAlerta (tipo) {
      if (tipo === 1) {
        alert('alerta archivo')
      } else { alert('alerta video') }
    }

  }
})
</script>

<style  scoped>
.text-white {
  color: #2c2c2c;
}
.btn-bg-color {
  background-color: #be1616 !important;
}
.v-card-title {
  /* display: flex; */
  justify-content: center;
  text-align: center;
  align-items: center;
  text-transform: uppercase;
  font-size: 15px;
  font-weight: bold;
}
.logo{
  max-width: 100%;
}
.text-center {
  text-align: center !important;
}
.mb-4 {
  margin-top: 1rem !important;
}
.d-flex {
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 366px) {
  .v-card-title {
    font-size: 12px;
  }
}

@media (max-width: 315px) {
  .v-card-title {
    font-size: 10px;
  }
}

@media (max-width: 282px) {
  .v-card-title {
    font-size: 9px;
  }
}
.v-card__actions {
  padding: 0px;
}
.texto {
  word-break: break-word;
}
</style>
