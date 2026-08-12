<template>
  <v-row>
    <v-card class="sombra-tarjeta ancho-completo" >
      <div class="titulo-curso">
        <h2 class="uppercase-text" style="color: #ccc;">CURSO {{ datos.type }}</h2>
        <h3 style="color: #ccc;">{{ datos?.course?.toUpperCase() || '' }}</h3>
      </div>
    </v-card>
    <v-col cols="12">
      <!-- Evaluación: botón para responder desde PWA -->
      <template v-if="datos.review_id && ['Evaluacion', 'Evaluacion Final'].includes(datos.tipo)">
        <v-card class="my-2 mb-4 d-flex flex-column sombra-tarjeta">
          <v-card-title class="color-texto mb-0 ml-0 pl-2 pb-0 texto-capitalizado">
            {{ datos.activity }}
          </v-card-title>
          <v-row>
            <v-col cols="12">
              <p style="margin: 1rem;">{{ datos.instrucciones }}</p>
            </v-col>
            <v-col cols="12">
              <v-btn
                block
                color="primary"
                large
                @click="$router.push(`/evaluacion/${$route.params.activityScheduleId}`)"
              >
                <v-icon left>mdi-school</v-icon>
                Responder evaluación
              </v-btn>
            </v-col>
          </v-row>
        </v-card>
      </template>

      <!-- Actividad WBT / Evaluacion WBT (SCORM) -->
      <template v-else-if="['Actividad WBT', 'Evaluacion WBT'].includes(datos.tipo)">
        <v-card class="my-2 mb-4 d-flex flex-column sombra-tarjeta">
          <v-card-title class="color-texto mb-0 ml-0 pl-2 pb-0 texto-capitalizado">
            {{ datos.activity }}
          </v-card-title>
          <v-row>
            <v-col cols="12">
              <p style="margin: 1rem;">{{ datos.instrucciones }}</p>
              <v-alert type="info" dense class="mb-3">
                <v-icon left small>mdi-information</v-icon>
                Esta actividad utiliza contenido SCORM. Se abrirá en una nueva ventana del navegador.
              </v-alert>
            </v-col>
            <v-col cols="12">
              <v-btn
                block
                color="#607d8b"
                large
                dark
                @click="abrirScorm"
              >
                <v-icon left>mdi-repeat-variant</v-icon>
                Abrir contenido SCORM
              </v-btn>
            </v-col>
          </v-row>
        </v-card>
      </template>

      <!-- Actividades con adjunto (PDF, etc.) -->
      <template v-else-if="datos.adjunto !== ''">
        <v-card class="my-2 mb-4 d-flex flex-column sombra-tarjeta">
          <v-card-title class="color-texto mb-0 ml-0 pl-2 pb-0 texto-capitalizado">
            {{ datos.activity }}
          </v-card-title>
          <v-row>
            <v-col cols="12">
              <p style="margin: 1rem;" v-html="datos.instrucciones"></p>
              <v-img
                class="align-end text-white"
                src="@/assets/pdf.png"
                max-height="100"
                contain
                @click="descargarArchivo(datos.adjunto)"
                style="cursor: pointer"
              ></v-img>
            </v-col>
            <v-col cols="12">
              <v-btn
                block
                class="bgPrimary texto-btn-ver"
                @click="descargarArchivo(datos.adjunto)"
              >
                VER <v-icon>mdi-arrow-right</v-icon>
              </v-btn>
            </v-col>
          </v-row>
        </v-card>
        <!-- Botón adicional para subir evidencia si es Taller/Practica/Calificacion -->
        <v-btn
          v-if="['Taller', 'Practica', 'Calificacion'].includes(datos.tipo) && datos.adjuntos == 1"
          block
          color="secondary"
          large
          class="mt-2"
          @click="$router.push(`/entregar-actividad/${$route.params.activityScheduleId}`)"
        >
          <v-icon left>mdi-upload</v-icon>
          Subir evidencia
        </v-btn>
      </template>

      <!-- Actividades con video -->
      <template v-else-if="datos.link_video !== ''">
        <v-card class="my-2 mb-4 d-flex flex-column sombra-tarjeta">
          <v-card-title class="color-texto mb-0 ml-0 pl-2 pb-0 texto-capitalizado">
            {{ datos.activity }}
          </v-card-title>
          <v-row class="video-container" style="margin: 0; padding: 0">
            <v-col cols="12">
              <p style="margin: 1rem;" v-html="datos.instrucciones"></p>
              <iframe
                v-if="isYouTubeVideo(datos.link_video)"
                :src="datos.link_video ? getYouTubeEmbedUrl(datos.link_video) : ''"
                width="100%"
                height="200"
                frameborder="0"
                allowfullscreen
              ></iframe>
              <video
                v-else
                :src="datos.link_video"
                width="100%"
                height="200"
                controls
                controlsList="nodownload"
              ></video>
            </v-col>
          </v-row>
        </v-card>
      </template>

      <!-- Tipo Taller/Practica/Calificacion sin adjunto (solo subir evidencia) -->
      <template v-else-if="['Taller', 'Practica', 'Calificacion'].includes(datos.tipo)">
        <v-card class="my-2 mb-4 d-flex flex-column sombra-tarjeta">
          <v-card-title class="color-texto mb-0 ml-0 pl-2 pb-0 texto-capitalizado">
            {{ datos.activity }}
          </v-card-title>
          <v-row>
            <v-col cols="12">
              <p style="margin: 1rem;">{{ datos.instrucciones }}</p>
            </v-col>
            <v-col cols="12">
              <v-btn
                block
                color="secondary"
                large
                @click="$router.push(`/entregar-actividad/${$route.params.activityScheduleId}`)"
              >
                <v-icon left>mdi-upload</v-icon>
                Subir evidencia
              </v-btn>
            </v-col>
          </v-row>
        </v-card>
      </template>

      <!-- Actividad genérica (solo instrucciones) -->
      <template v-else>
        <v-card class="my-2 mb-4 d-flex flex-column sombra-tarjeta">
          <v-card-title class="color-texto mb-0 ml-0 pl-2 pb-0 texto-capitalizado">
            {{ datos.activity }}
          </v-card-title>
          <v-row>
            <v-col cols="12">
              <p style="margin: 1rem;">{{ datos.instrucciones }}</p>
            </v-col>
          </v-row>
        </v-card>
      </template>
    </v-col>
  </v-row>
</template>

<script>
import axios from '@/utils/axios'
import Actividades from '@/services/Actividades'

export default {
  name: 'detalleActividad',

  data () {
    return {
      loading: false,
      datos: {},
      id: '',
      rutaurl: 'https://autotrainacademy.com/assets/Biblioteca/'
    }
  },

  async mounted () {
    await this.getData()
  },

  methods: {
    async getData () {
      this.id = this.$route.params.actividadId
      this.activitySchedule = this.$route.params.activityScheduleId
      const activity = new Actividades(axios)
      const { data } = await activity.actividadesid(this.id, this.activitySchedule)
      console.log(data, 'data actividad hoy')
      this.datos = data[0]
    },
    descargarArchivo (pdfUrl, nombre) {
      const enlaceDescarga = document.createElement('a')
      enlaceDescarga.href = pdfUrl
      enlaceDescarga.target = '_blank'
      enlaceDescarga.download = nombre
      enlaceDescarga.click()
    },
    async abrirScorm () {
      this.$router.push(`/scorm-viewer/${this.$route.params.activityScheduleId}`)
    },
    isYouTubeVideo (url) {
      return url && (url.includes('youtube.com') || url.includes('youtu.be'))
    },
    getYouTubeEmbedUrl (url) {
      const videoId = url.split('/').pop().split('?')[0]
      return `https://www.youtube.com/embed/${videoId}`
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
  max-width: 100%;
  margin: 0 auto;
}
.sombra-tarjeta {
  box-shadow: 0px 3px 1px -2px rgb(177, 177, 177),
    0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12) !important;
  margin: 10px;
  padding: 20px;
}
.ancho-completo {
  width: 100%;
}
.titulo-curso {
  text-align: center;
  margin-bottom: 10px;
}
</style>
