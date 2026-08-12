<template>
  <v-row class="fill-height pa-4">
    <v-col cols="12">
      <!-- Pantalla de instrucciones (antes de iniciar) -->
      <template v-if="!evaluacionIniciada && !cargando">
        <v-card class="sombra-tarjeta pa-6">
          <v-card-title class="text-h5 justify-center">{{ datosEvaluacion?.evaluacion || 'Evaluación' }}</v-card-title>
          <v-card-text class="text-center">
            <v-icon x-large color="primary" class="mb-4">mdi-school</v-icon>
            <p class="text-body-1" v-if="datosEvaluacion">
              <strong>{{ datosEvaluacion.totalPreguntas }}</strong> preguntas |
              Tiempo: <strong>{{ datosEvaluacion.tiempoDisponible }} min</strong> |
              Intentos: <strong>{{ datosEvaluacion.intentosRestantes }}/{{ datosEvaluacion.maxIntentos }}</strong>
            </p>
            <v-alert
              v-if="errorInicio"
              type="error"
              dense
              class="mb-4"
            >{{ errorInicio }}</v-alert>
          </v-card-text>
          <v-card-actions class="justify-center">
            <v-btn
              color="primary"
              x-large
              :disabled="!datosEvaluacion?.puedeIniciar"
              @click="iniciarEvaluacion"
            >
              <v-icon left>mdi-play-circle</v-icon>
              Iniciar evaluación
            </v-btn>
          </v-card-actions>
          <v-card-text v-if="datosEvaluacion?.yaRespondio" class="text-center">
            <v-btn text color="primary" @click="verResultadoPrevio">
              Ver resultado anterior
            </v-btn>
          </v-card-text>
        </v-card>
      </template>

      <!-- Evaluación en curso -->
      <template v-if="evaluacionIniciada">
        <!-- Timer -->
        <v-card class="sombra-tarjeta pa-2 mb-4">
          <v-row align="center" justify="center" no-gutters>
            <v-col cols="auto" class="mr-4">
              <v-icon>mdi-timer-outline</v-icon>
              <span class="text-h6" :class="tiempoRestante <= 60 ? 'red--text' : ''">
                {{ tiempoFormateado }}
              </span>
            </v-col>
            <v-col cols="auto">
              <v-chip :color="progresoColor" text-color="white" small>
                {{ preguntasRespondidas }}/{{ totalPreguntas }} respondidas
              </v-chip>
            </v-col>
          </v-row>
        </v-card>

        <!-- Preguntas -->
        <v-card
          v-for="(pregunta, idx) in preguntas"
          :key="pregunta.questionId"
          class="sombra-tarjeta pa-4 mb-4"
        >
          <v-card-title class="text-subtitle-1 pa-0 mb-2">
            <span class="font-weight-bold mr-2">{{ idx + 1 }}.</span>
            {{ pregunta.question }}
          </v-card-title>

          <!-- Imagen de la pregunta -->
          <v-img
            v-if="pregunta.source"
            :src="pregunta.source"
            max-height="200"
            contain
            class="mb-3"
          ></v-img>

          <v-radio-group
            v-model="respuestasSeleccionadas[pregunta.questionId]"
            :mandatory="false"
            hide-details
          >
            <v-radio
              v-for="opcion in pregunta.respuestas"
              :key="opcion.answer_id"
              :label="opcion.answer"
              :value="opcion.answer_id"
              color="primary"
              class="mb-1"
            >
              <template v-slot:label>
                <div class="d-flex align-center">
                  <v-img
                    v-if="opcion.source"
                    :src="opcion.source"
                    max-height="30"
                    max-width="30"
                    contain
                    class="mr-2"
                  ></v-img>
                  <span>{{ opcion.answer }}</span>
                </div>
              </template>
            </v-radio>
          </v-radio-group>
        </v-card>

        <!-- Botón enviar -->
        <v-card-actions class="justify-center pa-4">
          <v-btn
            color="success"
            x-large
            :loading="enviando"
            :disabled="enviando"
            @click="confirmarEnvio"
          >
            <v-icon left>mdi-send</v-icon>
            Enviar evaluación
          </v-btn>
        </v-card-actions>
      </template>

      <!-- Cargando -->
      <v-overlay :value="cargando">
        <v-progress-circular indeterminate size="64" color="primary"></v-progress-circular>
        <p class="mt-4 white--text">{{ mensajeCarga }}</p>
      </v-overlay>

      <!-- Dialog de confirmación -->
      <v-dialog v-model="dialogConfirmar" max-width="400">
        <v-card>
          <v-card-title class="text-h5">Confirmar envío</v-card-title>
          <v-card-text>
            ¿Está seguro de enviar la evaluación?
            <p class="mt-2"><strong>{{ preguntasRespondidas }}/{{ totalPreguntas }}</strong> preguntas respondidas.</p>
            <v-alert v-if="preguntasRespondidas < totalPreguntas" type="warning" dense>
              Faltan preguntas por responder.
            </v-alert>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn text @click="dialogConfirmar = false">Cancelar</v-btn>
            <v-btn color="primary" @click="enviarEvaluacion" :loading="enviando">Confirmar</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-col>
  </v-row>
</template>

<script>
import EvaluacionService from '@/services/Evaluacion'
import axios from '@/utils/axios'

const evaluacionApi = new EvaluacionService(axios)

export default {
  name: 'EvaluacionView',

  data () {
    return {
      // Estado de la evaluación
      activityScheduleId: null,
      datosEvaluacion: null,
      evaluacionIniciada: false,
      preguntas: [],
      respuestasSeleccionadas: {},
      reviewsAnswerId: null,
      dateCreation: null,
      tiempoDisponible: 0,

      // Timer
      timerInterval: null,
      tiempoRestante: 0,

      // UI
      cargando: false,
      enviando: false,
      errorInicio: '',
      mensajeCarga: 'Cargando...',
      dialogConfirmar: false
    }
  },

  computed: {
    totalPreguntas () {
      return this.preguntas.length
    },
    preguntasRespondidas () {
      return Object.values(this.respuestasSeleccionadas).filter(v => v !== undefined && v !== null).length
    },
    tiempoFormateado () {
      const min = Math.floor(this.tiempoRestante / 60)
      const seg = this.tiempoRestante % 60
      return `${String(min).padStart(2, '0')}:${String(seg).padStart(2, '0')}`
    },
    progresoColor () {
      const pct = this.totalPreguntas > 0 ? this.preguntasRespondidas / this.totalPreguntas : 0
      if (pct >= 1) return 'green'
      if (pct >= 0.5) return 'orange'
      return 'red'
    }
  },

  async mounted () {
    this.activityScheduleId = parseInt(this.$route.params.activityScheduleId)
    await this.verificarEstado()
  },

  beforeDestroy () {
    this.detenerTimer()
  },

  methods: {
    async verificarEstado () {
      this.cargando = true
      this.mensajeCarga = 'Verificando estado...'
      try {
        this.datosEvaluacion = await evaluacionApi.verificarEstado(this.activityScheduleId)
        // Si ya hay una evaluación en curso (reviewsAnswerId con preguntas en store)
        const storeEval = this.$store.getters['evaluacion/evaluacionEnCurso']
        if (storeEval.reviewsAnswerId && storeEval.preguntas.length > 0) {
          // Recuperar evaluación en curso
          this.preguntas = storeEval.preguntas
          this.reviewsAnswerId = storeEval.reviewsAnswerId
          this.tiempoDisponible = storeEval.tiempoDisponible
          this.dateCreation = storeEval.dateCreation
          this.iniciarTimer()
          this.evaluacionIniciada = true
        } else if (this.datosEvaluacion.reviewsAnswerId && !this.datosEvaluacion.resultado) {
          // Hay un intento previo sin finalizar - recuperar preguntas
          try {
            const pregData = await evaluacionApi.obtenerPreguntas(this.datosEvaluacion.reviewsAnswerId)
            if (pregData && pregData.preguntas) {
              this.preguntas = pregData.preguntas
              this.reviewsAnswerId = pregData.reviewsAnswerId
              this.tiempoDisponible = pregData.tiempoDisponible
              this.dateCreation = pregData.dateCreation
              this.$store.commit('evaluacion/setEvaluacionEnCurso', {
                reviewsAnswerId: pregData.reviewsAnswerId,
                preguntas: pregData.preguntas,
                tiempoDisponible: pregData.tiempoDisponible,
                dateCreation: pregData.dateCreation
              })
              this.iniciarTimer()
              this.evaluacionIniciada = true
            }
          } catch (e) {
            // No se pudo recuperar, mostrar pantalla de inicio normal
          }
        }
      } catch (error) {
        this.errorInicio = 'Error al verificar el estado de la evaluación'
      } finally {
        this.cargando = false
      }
    },

    async iniciarEvaluacion () {
      this.cargando = true
      this.mensajeCarga = 'Preparando evaluación...'
      try {
        const data = await this.$store.dispatch('evaluacion/iniciarEvaluacion', this.activityScheduleId)
        this.preguntas = data.preguntas
        this.reviewsAnswerId = data.reviewsAnswerId
        this.tiempoDisponible = data.tiempoDisponible
        this.dateCreation = data.dateCreation
        this.respuestasSeleccionadas = {}
        this.iniciarTimer()
        this.evaluacionIniciada = true
      } catch (error) {
        let msg = 'Error al iniciar la evaluación'
        try { msg = JSON.parse(error.message).error || msg } catch (e) { /* ignore */ }
        this.errorInicio = msg
      } finally {
        this.cargando = false
      }
    },

    iniciarTimer () {
      this.tiempoRestante = this.tiempoDisponible * 60
      this.detenerTimer()
      this.timerInterval = setInterval(() => {
        this.tiempoRestante--
        if (this.tiempoRestante <= 0) {
          this.detenerTimer()
          this.enviarEvaluacion()
        }
      }, 1000)
    },

    detenerTimer () {
      if (this.timerInterval) {
        clearInterval(this.timerInterval)
        this.timerInterval = null
      }
    },

    confirmarEnvio () {
      this.dialogConfirmar = true
    },

    async enviarEvaluacion () {
      this.dialogConfirmar = false
      this.enviando = true
      this.detenerTimer()

      try {
        const respuestas = []
        for (const qId of Object.keys(this.respuestasSeleccionadas)) {
          const aId = this.respuestasSeleccionadas[qId]
          if (aId !== undefined && aId !== null) {
            respuestas.push({ questionId: parseInt(qId), answerId: aId })
          }
        }

        const resultado = await this.$store.dispatch('evaluacion/responderEvaluacion', {
          reviewsAnswerId: this.reviewsAnswerId,
          respuestas
        })

        this.$store.commit('evaluacion/limpiarEvaluacion')
        this.$router.replace(`/resultado-evaluacion/${this.reviewsAnswerId}`)
      } catch (error) {
        let msg = 'Error al enviar la evaluación'
        try { msg = JSON.parse(error.message).error || msg } catch (e) { /* ignore */ }
        this.$swal({ text: msg, icon: 'error', confirmButtonText: 'OK' })
        // Reanudar timer si falló el envío
        this.iniciarTimer()
      } finally {
        this.enviando = false
      }
    },

    verResultadoPrevio () {
      if (this.datosEvaluacion?.reviewsAnswerId) {
        this.$router.push(`/resultado-evaluacion/${this.datosEvaluacion.reviewsAnswerId}`)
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
