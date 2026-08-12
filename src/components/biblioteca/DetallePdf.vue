<template>
  <v-row>
    <v-col cols="12" style="z-index: 0 !important;">
      <iframe :src="rutapdf" width="100%" style="height: calc(100vh - 150px); min-height: 500px;"></iframe>
      <v-btn
        block
        color="primary"
        class="mt-2"
        @click="descargarPdf"
      >
        <v-icon left>mdi-download</v-icon>
        DESCARGAR PDF
      </v-btn>
    </v-col>
  </v-row>

</template>

<script>
// OR THE FOLLOWING IMPORT FOR VUE 2
/* import VuePdfEmbed from 'vue-pdf-embed/dist/vue2-pdf-embed' */
/* eslint-disable */
import PDFViewer from 'pdf-viewer-vue/dist/vue2-pdf-viewer'

export default {
  name: 'detallePdf',
  components: {
    // PDFViewer
    /*  VuePdfEmbed */
  },
  data () {
    return {
      isLoading: true,
      page: null,
      pageCount: 1,
      rutaurl: 'https://autotrainacademy.com/assets/Biblioteca/',
      showAllPages: true,
      rutapdf: '',
      nomreArchivo: '',
    }
  },
  mounted () {
    this.nomreArchivo = this.$route.params.rutapdf
    this.rutapdf = `${this.rutaurl}${this.nomreArchivo}`
  },
  methods: {
    handleDownload () {
      // Lógica para manejar la descarga del PDF
      console.log('Se ha solicitado la descarga del PDF')
    },
    descargarPdf () {
      const enlaceDescarga = document.createElement('a')
      enlaceDescarga.href = this.rutapdf
      enlaceDescarga.target = '_blank'
      enlaceDescarga.download = this.nomreArchivo
      enlaceDescarga.click()
    }

  }
}
</script>
<style scoped>
.pdf-viewer{
  height: 100vh;
  min-width:390px !important;
  z-index: 0 ;
}
.pdf-viewer__header{
  z-index: 0 !important;
}

</style>
