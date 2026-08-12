<template>
  <v-row class="mx-auto ma-4">
    <v-col v-for="el in datos" :key="el.specialty_id" cols="12" md="6">
      <v-card variant="outlined" class="sombra-tarjeta text-center mb-4">
        <v-card-title class="color-texto mb-0 pb-4 text-truncate">{{
          el.specialty ? el.specialty.toUpperCase() : ""
        }}</v-card-title>
        <v-row justify="left" class="mt-2">
          <!--  <v-col
            cols="6"
            pa-2
            v-for="(item, index) in el.tipos"
            :key="index"
            @click="verDetalle(el.specialty_id, item.tipoid)"
          >
            <v-img :src="item.url_icono" width="120"></v-img>
            <div class="black--text primera-letra-mayuscula">{{ item.tipo }}</div>
          </v-col> -->
          <v-col
            cols="6"
            v-for="(item, index) in el.tipos"
            :key="index"
            @click="verDetalle(el.specialty_id, item.tipoid)"
          >
            <v-row justify="center" align="center" class="text-center">
              <v-col cols="auto" style="padding: 0px;">
                <v-img :src="item.url_icono" width="60"></v-img>
              </v-col>
              <v-col cols="12" class="black--text primera-letra-mayuscula">
                {{ item.tipo }}
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-card>
    </v-col>
  </v-row>
</template>
<script>
import Especialidad from '@/services/Especialidad'
import axios from '@/utils/axios'
import Vue from 'vue'
export default Vue.extend({
  name: 'BibliotecaPage',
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
    Ir (item) {
      console.log('tema')
    },
    async getData () {
      try {
        this.especialidadServices = new Especialidad(axios)
        const { data } = await this.especialidadServices.listar()
        this.datos = data
      } catch (error) {
        console.log('error categoria')
        console.log(JSON.parse(error.message).error)
      }
    },
    async verDetalle (especialidadid, tipoe) {
      this.$router.push(`/multimedia/${especialidadid}/${tipoe}`)
    }
    /*  async cargarMasDatos () {
      this.page++
      if (this.page === 1) return
      if (this.page > this.totalPage) return
      try {
        this.categoriaService.setPage(this.page)
        const result = await this.categoriaService.listar()
        const { data, page } = result
        this.page = page
        this.datos = [...this.datos, ...data]
      } catch (error) {
        console.log('Error al cargar más datos:', error)
      }
    } */
  }
})
</script>
<style scoped>
.text-white {
  color: #2c2c2c;
}
.btn-bg-color {
  background-color: #be1616 !important;
}
.v-card-title {
  display: flex;
  justify-content: center;
  text-align: center;
  align-items: center;
  text-transform: uppercase;
  font-size: 15px;
  font-weight: bold;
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
.sombra-tarjeta {
  box-shadow: 0px 3px 1px -2px rgb(177, 177, 177),
    0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12) !important;
}
.color-texto {
  color: #4c4b4b;
}
.primera-letra-mayuscula {
  text-transform: capitalize;
}
</style>
