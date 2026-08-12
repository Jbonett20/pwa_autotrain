<template>
  <v-row class="fill-height">
    <!-- Banners -->
    <slider :banners="banners" @redirect="redirigirBanner"></slider>
    <!-- End  Banners -->
    <!-- Calendario de actividades -->
    <Calendar />
    <!-- End Calendario de actividades -->
  </v-row>
</template>
<script>
import Vue from 'vue'
import axios from '@/utils/axios'
import Slider from '@/components/inicio/Slider'
import Calendar from '@/components/inicio/Calendar'
import Banner from '@/services/Banner'
import Activity from '@/services/Actividades'
import { mapActions } from 'vuex'

export default Vue.extend({
  components: {
    Slider,
    Calendar
  },
  // eslint-disable-next-line vue/multi-word-component-names
  name: 'inicio',
  data () {
    return {
      banners: [],
      datos: []
    }
  },
  mounted () {
    this.getData()
    this.getActividades()
  },
  methods: {
    redirigirBanner (item) {
      // console.log('item', { ...item })
    },
    async getData () {
      try {
        const banner = new Banner(axios)
        const { data } = await banner.listar()
        this.banners = data || []
      } catch (error) {
        this.banners = []
      }
    },
    async getActividades () {
      const tareas = new Activity(axios)
      const combinedData = await tareas.getListar()
      await this.datosCalendario(combinedData)
    },
    ...mapActions('calendario', ['datosCalendario'])
  }
})
</script>
