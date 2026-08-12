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
        <v-card-title class="color-texto mb-2 ml-0 pl-2 pb-0">
              {{ file?.name?.toUpperCase() }} <br> {{ file?.course?.toUpperCase() }}
        </v-card-title>
        <v-card-subtitle class="color-texto mb-0 ml-0 pl-2 pb-0">
            {{ file.start_date }} ::: {{ file.end_date }}
        </v-card-subtitle>
        <v-row
          class="video-container"
          style="margin: 0; padding: 0"
        >

          <v-col cols="12">
            <v-img
              class="align-end text-white"
              src="@/assets/video-33.png"
              max-height="100"
              contain
              @click="marcarAsistencia(file.schedule_id, file?.asistencia,file.file)"
              style="cursor: pointer"
            >
            </v-img>
          </v-col>
          <v-col cols="12">
            <v-btn
              block
              class="bgPrimary texto-btn-ver"
              @click="marcarAsistencia(file.schedule_id,file?.asistencia,file.file)"
            >
              VER <v-icon>mdi-arrow-right</v-icon></v-btn
            >
          </v-col>
        </v-row>
        <!-- <v-row
          class="video-container"
          style="margin: 0; padding: 0"
        >
          <v-col cols="12">
            <webview
              v-if="file.asistencia == 'SI'"
              :src="getYouTubeEmbedUrl(file.file)"
              width="100%"
              height="200"
            ></webview>
          </v-col>
        </v-row> -->
        <v-card-subtitle>
          {{ file?.detalle }}
        </v-card-subtitle>
      </v-card>
    </v-col>
  </v-row>
</template>
<script>
/* eslint-disable */
import axios from '@/utils/axios'
import Videos from '@/services/Videos'

export default {
  name: 'VideosCursos',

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
    this.getData()
  },

  methods: {
    async getData () {
      const ObjVideos = new Videos(axios)
      this.datos = await ObjVideos.listar()
    },
    getYouTubeEmbedUrl (url) {
      try {
        const videoUrl = new URL(url)
        if (videoUrl.hostname.includes('youtube.com')) {
          const videoId = videoUrl.searchParams.get('v')
          return videoId ? `https://www.youtube.com/embed/${videoId}` : url
        } else if (videoUrl.hostname.includes('youtu.be')) {
          const videoId = videoUrl.pathname.split('/').pop()
          return `https://www.youtube.com/embed/${videoId}`
        }
      } catch (error) {
        console.error('Invalid URL:', url, error)
      }
      return url
    },
    async marcarAsistencia (schedule_id, asistencia, url) {
      console.log(asistencia);
        if(asistencia == 'SI') {
          window.open(url, '_blank');
          return;
        }
        this.$swal({
            title: 'Marcar asistencia',
            text: 'Antes de continuar por favor confirme la asistencia.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sí, confirmar',
            cancelButtonText: 'No, confirmar',
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            }).then(async (result) => {
            if (result.isConfirmed) {
                const ObjVideos = new Videos(axios)
                await ObjVideos.setScheduleId(schedule_id)
                await ObjVideos.putAsistencia()
                window.open(url, '_blank');
                this.getData()
            }
        });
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
