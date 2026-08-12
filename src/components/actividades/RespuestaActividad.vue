<template>
  <v-container v-if="loading" class="d-flex justify-center align-center" style="min-height: 300px">
    <v-progress-circular indeterminate color="primary" size="64" />
  </v-container>

  <v-container v-else-if="error" class="d-flex justify-center align-center" style="min-height: 300px">
    <v-alert type="error" prominent>
      {{ error }}
    </v-alert>
  </v-container>

  <v-container v-else fluid>
    <!-- Cabecera -->
    <v-row>
      <v-col cols="12">
        <v-card class="sombra-tarjeta">
          <div class="titulo-curso">
            <h2 class="uppercase-text" style="color: #ccc;">{{ actividad.tipo || 'Actividad' }}</h2>
            <h3 style="color: #ccc;">{{ actividad.activity || 'Sin título' }}</h3>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Aviso de actividad vencida -->
    <v-row v-if="actividadVencida">
      <v-col cols="12">
        <v-alert type="error" prominent>
          <v-icon left>mdi-clock-alert</v-icon>
          Esta actividad ha vencido, no es posible subir archivos.
        </v-alert>
      </v-col>
    </v-row>

    <!-- Instrucciones -->
    <v-row v-if="actividad.instrucciones">
      <v-col cols="12">
        <v-card class="sombra-tarjeta">
          <v-card-title>Instrucciones</v-card-title>
          <v-card-text>
            <p style="white-space: pre-line;">{{ actividad.instrucciones }}</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Video si existe -->
    <v-row v-if="actividad.link_video">
      <v-col cols="12">
        <v-card class="sombra-tarjeta">
          <v-card-title>Video de referencia</v-card-title>
          <v-card-text>
            <iframe
              v-if="isYouTubeVideo(actividad.link_video)"
              :src="getYouTubeEmbedUrl(actividad.link_video)"
              width="100%"
              height="250"
              frameborder="0"
              allowfullscreen
            />
            <video
              v-else
              :src="actividad.link_video"
              width="100%"
              height="250"
              controls
              controlsList="nodownload"
            />
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Material de apoyo -->
    <v-row v-if="actividad.adjunto">
      <v-col cols="12">
        <v-card class="sombra-tarjeta">
          <v-card-title>Material de apoyo</v-card-title>
          <v-card-text>
            <v-img
              src="@/assets/pdf.png"
              max-height="80"
              contain
              class="mb-2"
              style="cursor: pointer"
              @click="descargarArchivo(actividad.adjunto)"
            />
            <v-btn block class="bgPrimary" @click="descargarArchivo(actividad.adjunto)">
              VER MATERIAL <v-icon right>mdi-arrow-right</v-icon>
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Estado de entrega actual -->
    <v-row v-if="permiteAdjuntos && estadoEntrega.tieneArchivo">
      <v-col cols="12">
        <v-card class="sombra-tarjeta" :color="estadoEntrega.calificado ? 'green lighten-5' : 'blue lighten-5'">
          <v-card-title>
            <v-icon left :color="estadoEntrega.calificado ? 'green' : 'blue'">
              {{ estadoEntrega.calificado ? 'mdi-check-circle' : 'mdi-clock-outline' }}
            </v-icon>
            {{ estadoEntrega.calificado ? 'Calificado' : 'Pendiente de calificación' }}
          </v-card-title>
          <v-card-text>
            <p><strong>Archivo:</strong> {{ estadoEntrega.archivoNombre }}</p>
            <p><strong>Enviado:</strong> {{ estadoEntrega.fechaEnvio }}</p>
            <p v-if="estadoEntrega.intentos"><strong>Intento:</strong> #{{ estadoEntrega.intentos }}</p>
            <p v-if="estadoEntrega.calificado && estadoEntrega.resultado !== null">
              <strong>Calificación:</strong> {{ estadoEntrega.resultado }}
            </p>
            <p v-if="estadoEntrega.comentarios"><strong>Tus comentarios:</strong> {{ estadoEntrega.comentarios }}</p>
            <div class="d-flex mt-3">
              <v-btn color="primary" class="mr-2" :href="estadoEntrega.archivoUrl" target="_blank" download>
                <v-icon left>mdi-download</v-icon> Descargar
              </v-btn>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Formulario de subida -->
    <v-row v-if="permiteAdjuntos && !actividadVencida">
      <v-col cols="12">
        <v-card class="sombra-tarjeta">
          <v-card-title>
            {{ estadoEntrega.tieneArchivo ? 'Reemplazar archivo' : 'Subir evidencia' }}
          </v-card-title>
          <v-card-text>
            <v-file-input
              v-model="archivoSeleccionado"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.gif,.mp4,.zip"
              placeholder="Selecciona un archivo"
              prepend-icon="mdi-paperclip"
              label="Archivo"
              show-size
              counter
            />

            <v-progress-linear
              v-if="subiendo"
              :value="progresoSubida"
              color="primary"
              height="8"
              class="mb-3"
            >
              <template v-slot:default>
                <strong>{{ progresoSubida }}%</strong>
              </template>
            </v-progress-linear>

            <v-textarea
              v-model="comentarios"
              label="Comentarios (opcional)"
              placeholder="Agrega un comentario sobre tu entrega..."
              auto-grow
              rows="2"
            />

            <v-btn
              block
              color="primary"
              large
              :disabled="!archivoSeleccionado || subiendo"
              :loading="subiendo"
              @click="subirArchivo"
            >
              <v-icon left>mdi-upload</v-icon>
              {{ estadoEntrega.tieneArchivo ? 'Reemplazar archivo' : 'Subir archivo' }}
            </v-btn>

            <v-alert v-if="mensajeExito" type="success" dense class="mt-3">{{ mensajeExito }}</v-alert>
            <v-alert v-if="mensajeError" type="error" dense class="mt-3">{{ mensajeError }}</v-alert>

            <v-btn
              v-if="estadoEntrega.tieneArchivo && !estadoEntrega.calificado && !actividadVencida"
              block
              color="error"
              outlined
              class="mt-2"
              :loading="eliminando"
              @click="eliminarArchivo"
            >
              <v-icon left>mdi-delete</v-icon>
              Eliminar archivo
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import ActividadEntregaService from '@/services/ActividadEntrega'
import axios from '@/utils/axios'

const entregaApi = new ActividadEntregaService(axios)

export default {
  name: 'RespuestaActividad',

  data () {
    return {
      activityScheduleId: null,
      actividad: {},
      estadoEntrega: {},
      loading: true,
      error: '',
      archivoSeleccionado: null,
      comentarios: '',
      subiendo: false,
      eliminando: false,
      progresoSubida: 0,
      mensajeExito: '',
      mensajeError: '',
      permiteAdjuntos: false,
      actividadVencida: false
    }
  },

  async mounted () {
    this.activityScheduleId = parseInt(this.$route.params.activityScheduleId)
    await this.cargarDatos()
  },

  methods: {
    async cargarDatos () {
      this.loading = true
      try {
        const [archivoData] = await Promise.all([
          entregaApi.obtenerArchivo(this.activityScheduleId)
        ])
        this.estadoEntrega = archivoData
        this.permiteAdjuntos = archivoData.permiteAdjuntos
        this.actividadVencida = archivoData.vencida
        this.actividad = archivoData
      } catch (e) {
        this.error = e.message || 'Error al cargar datos'
      } finally {
        this.loading = false
      }
    },

    async subirArchivo () {
      if (!this.archivoSeleccionado) return
      this.subiendo = true
      this.mensajeExito = ''
      this.mensajeError = ''
      this.progresoSubida = 0

      try {
        const result = await entregaApi.subirArchivo(
          this.activityScheduleId,
          this.archivoSeleccionado,
          this.comentarios,
          (progress) => { this.progresoSubida = progress }
        )
        this.mensajeExito = 'Archivo subido correctamente'
        this.archivoSeleccionado = null
        this.comentarios = ''
        // Recargar estado
        const archivoData = await entregaApi.obtenerArchivo(this.activityScheduleId)
        this.estadoEntrega = archivoData
      } catch (e) {
        this.mensajeError = e.message || 'Error al subir archivo'
      } finally {
        this.subiendo = false
      }
    },

    async eliminarArchivo () {
      this.eliminando = true
      try {
        await entregaApi.eliminarArchivo(this.activityScheduleId)
        this.estadoEntrega = { tieneArchivo: false }
        this.mensajeExito = 'Archivo eliminado'
      } catch (e) {
        this.mensajeError = e.message || 'Error al eliminar archivo'
      } finally {
        this.eliminando = false
      }
    },

    descargarArchivo (url) {
      window.open(url, '_blank')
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
.sombra-tarjeta {
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  border-radius: 8px;
}
</style>
