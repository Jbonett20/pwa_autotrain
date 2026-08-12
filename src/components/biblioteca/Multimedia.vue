<template>
  <v-row class="my-3 mx-auto">
    <v-col cols="6" md="6" v-for="el in datos" :key="el.library_id">
      <v-card :loading="loading" class="mx-auto" max-width>
        <v-card-title class="v-card-title color-fuente text-cut">{{
          el.name
        }}</v-card-title>
        <v-img
          class="align-end text-white"
          :src="imgSrc(el.fileType)"
          max-height="176"
          contain
          :aspect-ratio="16 / 9"
        >
        </v-img>
        <v-card-actions>
          <v-btn block class="bgPrimary texto-btn-ver" @click="Ir(el)"> VER <v-icon>mdi-arrow-right</v-icon></v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>
<script>
import Vue from 'vue'
import axios from '@/utils/axios'
import Biblioteca from '@/services/Biblioteca'
import pdfIcon from '@/assets/iconos/pdficon.png'
import jpgIcon from '@/assets/iconos/jpgicon.png'
export default Vue.extend({
  name: 'BibliotecaPage',
  data () {
    return {
      loading: false,
      datos: [],
      especialidadId: '',
      tipo: ''
    }
  },
  async mounted () {
    this.especialidadId = this.$route.params.especialidadid
    this.tipo = this.$route.params.tipoe
    this.getData()
  },
  methods: {
    Ir (item) {
      console.log(item)
      /* const { categoria_id: categoriaId, subcategoria_id: subcategoriaId, tipo_multimedia_id: tipo } = item
      const paramsSubCategoria = subcategoriaId ? `/${subcategoriaId}` : ''
      this.$router.push(`/detalle/${categoriaId}/${tipo}${paramsSubCategoria}`) */
    },
    async getData () {
      const biblioteca = new Biblioteca(axios)
      biblioteca.setEspecialidadId(this.especialidadId)
      biblioteca.setTipo(this.tipo)
      this.datos = await biblioteca.listar()
      console.log(this.datos)
      /* const tipoMultimediaService = new TipoMultimediaService(axios)
      tipoMultimediaService.setCategoriaId(this.categoriaId)
      tipoMultimediaService.setSubcategoriaId(this.subcategoriaId)
      this.datos = await tipoMultimediaService.listar()
      console.log(this.datos) */
      console.log(`${this.especialidadId} especilidad`)
      console.log(`${this.tipo} tipoMultimedia`)
    },
    imgSrc (tipe) {
      console.log(tipe)
      if (tipe === 'pdf') { return pdfIcon }
      if (tipe === 'jpg') { return jpgIcon }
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
  font-size: 15px;
  font-weight: bold;
}

.text-cut {
  display: inline-block;
  width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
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
</style>
