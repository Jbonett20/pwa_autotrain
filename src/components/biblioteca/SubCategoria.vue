<template>
  <v-row class="my-1 mx-auto">
    <v-col cols="12" md="6" v-for="result in datos" :key="result.name">
      <v-card :loading="loading" class="mx-auto" max-width>
        <v-card-title class="v-card-title color-fuente">{{
          result.nombre
        }}</v-card-title>
        <v-img
          class="align-end text-white"
          :src="result.imagen_url"
          cover
          max-height="176"
          contain
          :aspect-ratio="16/9"
        >
        </v-img>
        <v-card-actions class="v-card-actions">
          <v-btn left class="bgPrimary texto-btn-ver" @click="Ir(result)">
            VER <v-icon>mdi-arrow-right</v-icon>
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>
<script>
import Vue from 'vue'
import SubCategoria from '@/services/SubCategoria'
import axios from '@/utils/axios'
export default Vue.extend({
  name: 'subCategoria',
  data () {
    return {
      loading: false,
      datos: []
    }
  },
  async mounted () {
    this.getData()
  },
  methods: {
    Ir (item) {
      const categoriaId = item.categoria.categoria_id
      this.$router.push(`/multimedia/${categoriaId}/${item.subcategoria_id}`)
    },
    async getData () {
      const subCategoria = new SubCategoria(axios)
      subCategoria.setCategoriaId(this.$route.params.categoriId)
      this.datos = await subCategoria.listar()
    }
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
  font-size: 25px;
  font-weight: bold;
}
.v-card-actions {
  display: flex;
  justify-content: right;
}
</style>
