<template>
  <v-container v-if="circular && Object.keys(circular).length">
    <v-card class="mx-auto" max-width="600">
      <v-card-title class="uppercase-text">
        <h2>{{ title }}</h2>
      </v-card-title>
      <v-card-text>
        <p>{{ newsletter }}</p>
      </v-card-text>
      <v-card>
        <v-img src="@/assets/pdf.png" aspect-ratio="1" fill-height></v-img>
      </v-card>
      <v-card-actions>
        <v-btn v-if="pdfUrl" @click="descargarPDF" class="ml-2" color="bgPrimary" dark rounded>
        <v-icon>mdi-download</v-icon> Descargar PDF
      </v-btn>
    </v-card-actions>
      <small>Fecha de Creación: {{ formatFecha(circular.date_edition) }}</small>
    </v-card>
  </v-container>
</template>

<script>
import CircularServices from '@/services/Circulares.ts'
import axios from '@/utils/axios'

export default {
  name: 'DetallesCirculares',
  data () {
    return {
      circular: {},
      pdfUrl: '',
      title: '',
      dateEdition: '',
      newsletter: ''
    }
  },
  async mounted () {
    await this.getData()
  },
  methods: {
    async getData () {
      try {
        const circularId = this.$route.params.id
        const circularServices = new CircularServices(axios)
        const { data } = await circularServices.ObtenerPorId(circularId)
        this.circular = data
        if (!this.circular) {
          console.error('Error: circular no definido.')
          return
        }
        this.pdfUrl = `https://autotrainacademy.com/assets/gallery/circulares/${this.circular.file_data}`
        this.title = this.circular.title
        this.dateEdition = this.circular.date_edition
        this.newsletter = this.circular.newsletter
      } catch (error) {
        console.error('Error al obtener detalles de la circular:', error)
      }
    },

    formatFecha (fecha) {
      const date = new Date(fecha)
      return date.toLocaleDateString()
    },

    descargarPDF () {
      window.open(this.pdfUrl, '_blank')
    }
  }
}
</script>
<style scoped>
.uppercase-text {
  text-transform: uppercase;
}
</style>
