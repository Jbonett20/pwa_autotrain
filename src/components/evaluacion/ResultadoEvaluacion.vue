<template>
  <v-row class="fill-height pa-4">
    <v-col cols="12">
      <v-card class="sombra-tarjeta pa-6" v-if="resultado">
        <!-- Título -->
        <v-card-title class="text-h5 justify-center">
          {{ resultado.evaluacion || 'Resultado de evaluación' }}
        </v-card-title>

        <!-- Puntaje circular -->
        <div class="text-center my-6">
          <v-progress-circular
            :value="porcentaje"
            :size="160"
            :width="12"
            :color="aprobado ? 'green' : 'red'"
            rotate="-90"
          >
            <div class="text-center">
              <div class="text-h4 font-weight-bold">{{ resultado.score }}</div>
              <div class="text-subtitle-1">de {{ resultado.availableScore }}</div>
            </div>
          </v-progress-circular>
        </div>

        <!-- Resumen -->
        <v-card-text class="text-center">
          <v-row justify="center" class="mb-4">
            <v-col cols="auto">
              <v-chip color="green" text-color="white" class="mr-2">
                <v-icon left>mdi-check-circle</v-icon>
                {{ resultado.respuestasCorrectas }} correctas
              </v-chip>
            </v-col>
            <v-col cols="auto">
              <v-chip color="red" text-color="white">
                <v-icon left>mdi-close-circle</v-icon>
                {{ resultado.respuestasIncorrectas }} incorrectas
              </v-chip>
            </v-col>
          </v-row>

          <v-alert
            :type="aprobado ? 'success' : 'error'"
            prominent
            class="mb-4"
          >
            {{ aprobado ? '✅ APROBADO' : '❌ REPROBADO' }}
          </v-alert>

          <!-- Información de intentos -->
          <v-row v-if="resultado.puedeReintentar" justify="center" class="mb-4">
            <v-col cols="auto">
              <v-chip color="orange" text-color="white">
                Intentos: {{ resultado.intentosUsados }}/{{ resultado.maxIntentos }}
              </v-chip>
            </v-col>
            <v-col cols="auto">
              <v-btn
                color="primary"
                small
                @click="reintentar"
              >
                <v-icon left small>mdi-refresh</v-icon>
                Reintentar
              </v-btn>
            </v-col>
          </v-row>
        </v-card-text>

        <!-- Detalle por pregunta -->
        <v-card-title class="text-h6">Detalle por pregunta</v-card-title>
        <v-divider class="mb-4"></v-divider>

        <v-card
          v-for="(det, idx) in resultado.detalle"
          :key="idx"
          class="mb-3 pa-3"
          flat
          :color="det.resultado === 'SI' ? 'green lighten-5' : 'red lighten-5'"
        >
          <v-row no-gutters>
            <v-col cols="1" class="text-center">
              <v-icon :color="det.resultado === 'SI' ? 'green' : 'red'">
                {{ det.resultado === 'SI' ? 'mdi-check-circle' : 'mdi-close-circle' }}
              </v-icon>
            </v-col>
            <v-col cols="11">
              <p class="font-weight-bold mb-1">{{ idx + 1 }}. {{ det.question }}</p>
              <p class="mb-0 text-body-2">
                Tu respuesta: <strong>{{ det.respuesta }}</strong>
                <v-chip x-small :color="det.resultado === 'SI' ? 'green' : 'red'" text-color="white" class="ml-2">
                  {{ det.resultado === 'SI' ? 'Correcto' : 'Incorrecto' }}
                </v-chip>
              </p>
              <p class="text-caption mt-1 mb-0">Valor: {{ det.valor }} pts</p>
            </v-col>
          </v-row>
        </v-card>

        <!-- Botones -->
        <v-card-actions class="justify-center mt-4">
          <v-btn color="primary" @click="volverInicio">
            <v-icon left>mdi-home</v-icon>
            Volver al inicio
          </v-btn>
        </v-card-actions>
      </v-card>

      <!-- Estado carga -->
      <v-overlay :value="cargandoStore">
        <v-progress-circular indeterminate size="64" color="primary"></v-progress-circular>
      </v-overlay>
    </v-col>
  </v-row>
</template>

<script>
import EvaluacionService from '@/services/Evaluacion'
import axios from '@/utils/axios'

const evaluacionApi = new EvaluacionService(axios)

export default {
  name: 'ResultadoEvaluacion',

  data () {
    return {
      resultado: null
    }
  },

  computed: {
    cargandoStore () {
      return this.$store.getters['evaluacion/cargando']
    },
    porcentaje () {
      if (!this.resultado || !this.resultado.availableScore) return 0
      return Math.round((this.resultado.score / this.resultado.availableScore) * 100)
    },
    aprobado () {
      return this.resultado?.aprobado || false
    }
  },

  async mounted () {
    // Intentar obtener resultado del store primero
    const storeResultado = this.$store.getters['evaluacion/resultado']
    if (storeResultado) {
      this.resultado = storeResultado
    } else {
      // Consultar al backend
      const reviewsAnswerId = parseInt(this.$route.params.reviewsAnswerId)
      try {
        this.resultado = await this.$store.dispatch('evaluacion/consultarResultado', reviewsAnswerId)
      } catch (error) {
        this.$swal({ text: 'Error al consultar el resultado', icon: 'error', confirmButtonText: 'OK' })
        this.$router.push('/')
      }
    }
  },

  methods: {
    volverInicio () {
      this.$store.dispatch('evaluacion/limpiarEvaluacion')
      this.$router.push('/')
    },
    reintentar () {
      if (this.resultado.activityScheduleId) {
        this.$store.dispatch('evaluacion/limpiarEvaluacion')
        this.$router.push(`/evaluacion/${this.resultado.activityScheduleId}`)
      }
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
