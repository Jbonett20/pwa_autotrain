<template>
  <v-row>
    <v-col cols="12">
      <v-card
        text=""
        class="my-2 mb-4 d-flex flex-column sombra-tarjeta"
        v-for="(file, index) in datos"
        :key="index"
        style="
          display: flex;
          justify-content: center;
          margin: 10px;
          padding: 10px;
        "
      >
        <v-card-title class="color-texto mb-0 ml-0 pl-2 pb-0">{{
          file.name ? file.name.toUpperCase() : ""
        }}</v-card-title>

        <v-row v-if="file.fileType === 'mp4'">
          <v-col cols="12">
            <video
              poster="@/assets/video-fondo.png"
              :id="'player_' + index"
              class="align-end video-container"
              height="200"
              width="100%"
              controls
            >
              <source :src="'https://autotrainacademy.com/assets/Biblioteca/' + file.file" type="video/mp4"/>
            </video>
          </v-col>
        </v-row>

        <v-row v-if="file.fileType === 'pdf'">
          <v-col cols="12">
            <v-img
              class="align-end text-white"
              src="@/assets/pdf.png"
              max-height="100"
              contain
              @click="pdfDetalle(file.file,file.name)"
              style="cursor: pointer"
            >
            </v-img>
          </v-col>
          <v-col cols="12">
            <v-btn
              block
              class="bgPrimary texto-btn-ver"
              @click="pdfDetalle(file.file,file.name)"
            >
              VER <v-icon>mdi-arrow-right</v-icon></v-btn
            >
          </v-col>
        </v-row>

        <v-row v-if="file.fileType === 'png'">
          <v-col cols="12">
            <v-img
              class="align-end text-white"
              :src="file.image"
              max-height="200"
              width="100%"
              @click="descargarArchivo(file.file, file.name)"
              style="cursor: pointer"
            >
            </v-img>
          </v-col>

          <v-col cols="12">
            <v-btn
              block
              class="bgPrimary texto-btn-ver"
              @click="descargarArchivo(file.file, file.name)"
            >
              VER <v-icon>mdi-arrow-right</v-icon></v-btn
            >
          </v-col>
        </v-row>
        <v-row v-if="file.fileType === 'jpg'">
          <v-col cols="12">
            <v-img
              class="align-end text-white"
              :src="file.image"
              max-height="200"
              width="100%"
              @click="descargarArchivo(file.file, file.name)"
              style="cursor: pointer"
            >
            </v-img>
          </v-col>

          <v-col cols="12">
            <v-btn
              block
              class="bgPrimary texto-btn-ver"
              @click="descargarArchivo(file.file, file.name)"
            >
              VER <v-icon>mdi-arrow-right</v-icon></v-btn
            >
          </v-col>
        </v-row>

        <v-row
          v-if="file.fileType === 'youtube'"
          class="video-container"
          style="margin: 0; padding: 0"
        >
          <v-col cols="12">
            <iframe
              :src="getYouTubeEmbedUrl(file.file)"
              width="100%"
              height="200"
              frameborder="0"
              allowfullscreen
            ></iframe>
          </v-col>
        </v-row>
      </v-card>
    </v-col>
  </v-row>
</template>
<script>
import axios from '@/utils/axios'
import Biblioteca from '@/services/Biblioteca'

export default {
  name: 'detalleMultimedia',

  data () {
    return {
      loading: false,
      datos: [],
      especialidadId: '',
      tipo: '',
      rutaurl: 'https://autotrainacademy.com/assets/Biblioteca/'
    }
  },

  mounted () {
    this.especialidadId = this.$route.params.especialidadid
    this.tipo = this.$route.params.tipo
    this.getData()
  },

  methods: {
    async getData () {
      const biblioteca = new Biblioteca(axios)
      biblioteca.setEspecialidadId(this.especialidadId)
      biblioteca.setTipo(this.tipo)
      this.datos = await biblioteca.listar()
      console.log(this.datos)
    },
    descargarArchivo (pdfUrl, nombre) {
      const enlaceDescarga = document.createElement('a') // Crear un enlace de descarga dinámico
      enlaceDescarga.href = pdfUrl // Establecer la URL del PDF
      enlaceDescarga.target = '_blank' // Abrir en una nueva ventana/tabla
      enlaceDescarga.download = nombre // Nombre del archivo para descargar
      enlaceDescarga.click() // Simular un clic en el enlace para iniciar la descarga
    },
    getYouTubeEmbedUrl (url) {
      const videoId = url.split('/').pop().split('?')[0] // Obtener el ID del video de YouTube desde la URL
      console.log(`https://www.youtube.com/embed/${videoId}`, 'youtube')
      return `https://www.youtube.com/embed/${videoId}` // Construir la URL de inserción de YouTube
    },
    async pdfDetalle (rutapdf, nombre) {
      const url = rutapdf.includes('https') ? rutapdf : this.rutaurl + rutapdf
      this.$router.push(`/detallepdf/${encodeURIComponent(url)}`)
      this.$router.push(`/detallepdf/${rutapdf}`)
    }
  }
}
</script>
<style scoped>
.text-white {
  color: #ffffff;
}
.btn-bg-color {
  background-color: #be1616 !important;
}
.video-container {
  max-width: 100%; /* Ajusta el valor según tus necesidades */
  margin: 0 auto; /* Centra el reproductor de video en la pantalla */
}

.sombra-tarjeta {
  box-shadow: 0px 3px 1px -2px rgb(177, 177, 177),
    0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12) !important;
}
</style>
