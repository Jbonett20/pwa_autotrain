<template>
  <div>
    <v-col cols="12">
      <!-- <v-select
        v-model="filtroCurso"
        :items="cursosDisponibles"
        item-text="name"
        item-value="value"
        label="Filtrar por curso"
        dense
        outlined
      ></v-select> -->
      <v-autocomplete
        v-model="filtroCurso"
        item-text="name"
        item-value="value"
        label="Filtrar por curso"
        :items="cursosDisponibles"
        dense
        outlined
      ></v-autocomplete>
    </v-col>
    <v-col cols="12">
      <v-btn-toggle v-model="filtroEstado" mandatory dense group class="mb-2">
        <v-btn small value="all">Todas</v-btn>
        <v-btn small value="pending">Pendientes</v-btn>
        <v-btn small value="submitted">Enviadas</v-btn>
        <v-btn small value="graded">Calificadas</v-btn>
        <v-btn small value="expired">Vencidas</v-btn>
      </v-btn-toggle>
    </v-col>
    <div class="sombra-tarjeta">
      <div v-if="filteredData.length > 0">
        <div v-for="(actividad,index) in filteredData" :key="index" class="actividad-card">
          <h2 class="uppercase-text" style="color: rgb(0, 0, 0);">CURSO {{ actividad.type }}</h2>
          <h3 style="color: rgb(0, 0, 0);">{{ actividad.course.toUpperCase() }}</h3>
          <v-divider style="width: 100%;"></v-divider>
          <h3 style="color: black;">{{ actividad.activity.toUpperCase() }}</h3>
          <p style="color: #0a0a0a;">Tipo de actividad: {{ actividad.tipo }}</p>
          <p style="color: #111111;">Inicia: {{ actividad.desde }}</p>
          <p style="color: #070707;">Vence: {{ actividad.hasta }}</p>
          <v-chip
            v-if="actividad.estado"
            small
            :color="colorEstado(actividad.estado)"
            dark
            class="mb-2"
          >
            {{ labelEstado(actividad.estado) }}{{ actividad.estado === 'graded' && actividad.resultado ? `: ${actividad.resultado}` : '' }}
          </v-chip>
          <p>
            <v-switch v-model="actividad.chequeado" label="Actividad realizada"
            @change="changeState(actividad.activity_schedule_id, actividad.chequeado)" class="switch-right"></v-switch>
            <v-divider style="width: 100%;"></v-divider>
          </p>
          <div class="d-flex justify-content-between align-items-center">
        <v-btn
          v-if="actividad.reviewId"
          color="primary"
          class="mr-2"
          @click="$router.push(`/evaluacion/${actividad.activity_schedule_id}`)"
        >
          Responder evaluación
        </v-btn>
        <v-btn
          v-else-if="actividad.tipoActividad === 'scorm_wbt' || actividad.tipoActividad === 'scorm_evaluacion'"
          color="#607d8b"
          class="mr-2 white--text"
          @click="abrirScorm(actividad)"
        >
          <v-icon left small>mdi-repeat-variant</v-icon>
          Abrir SCORM
        </v-btn>
        <v-btn
          v-else-if="['Taller', 'Practica', 'Calificacion'].includes(actividad.tipo) && actividad.adjuntar == 1"
          color="secondary"
          class="mr-2"
          @click="$router.push(`/entregar-actividad/${actividad.activity_schedule_id}`)"
        >
          Subir evidencia
        </v-btn>
        <v-btn
          v-else
          style="color: #474849;"
          class="light-gray-button"
          @click="verDetalleActividad(actividad.activity_id, actividad.activity_schedule_id, actividad.hasta, actividad.respondido)"
        >
          Ir a la actividad
        </v-btn>
        <v-spacer />
        <P>Respondida  <v-icon
            dark
            right
            :color="actividad.respondio === 'SI' ? 'blue' : 'red'"
          >
          {{ actividad.respondio === 'SI' ? 'mdi-checkbox-marked-circle' : 'mdi-cancel' }}
          </v-icon> </P>
      </div>
        </div>
      </div>
      <div v-else>
        <div class="actividad-card">
          <p>No hay actividades para el curso seleccionado.</p>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import axios from '@/utils/axios'
import Actividades from '@/services/Actividades'

export default {
  name: 'TotalActividades',

  data () {
    return {
      loading: false,
      datos: [],
      id: '',
      filtroCurso: 'TODOS',
      filtroEstado: 'all',
      cursosDisponibles: []
    }
  },

  mounted () {
    this.getData()
  },

  computed: {
    filteredData () {
      let filtered = this.datos
      // Filtro por curso
      if (this.filtroCurso !== 'TODOS') {
        filtered = filtered.filter((a) => a.course === this.filtroCurso)
      }
      // Filtro por estado
      if (this.filtroEstado !== 'all') {
        filtered = filtered.filter((a) => a.estado === this.filtroEstado)
      }
      return filtered
    }
  },

  methods: {
    colorEstado (estado) {
      const colores = { pending: 'blue', submitted: 'orange', graded: 'green', expired: 'red', completed: 'green' }
      return colores[estado] || 'grey'
    },
    labelEstado (estado) {
      const labels = { pending: 'Pendiente', submitted: 'Enviado', graded: 'Calificado', expired: 'Vencido', completed: 'Completado' }
      return labels[estado] || estado
    },
    async changeState (activityScheduleId, value) {
      const newValue = value ? 1 : 0
      const activity = new Actividades(axios)
      await activity.check(activityScheduleId, newValue)
      this.getData()
    },

    async getData () {
      const activity = new Actividades(axios)
      const { data } = await activity.Listar()
      this.datos = data
      this.cursosDisponibles = data.map(obj => ({ name: obj.course.toUpperCase(), value: obj.course }))
    },

    async abrirScorm (actividad) {
      this.$router.push(`/scorm-viewer/${actividad.activity_schedule_id}`)
    },

    async verDetalleActividad (activityId, activityScheduleId, hasta, respondio) {
      const now = new Date()
      const actividadVencida = new Date(hasta) < now
      const actividadRespondida = respondio === 'SI'

      if (actividadVencida) {
        this.Notification('La actividad ya venció.', 'info')
      } else if (actividadRespondida) {
        this.Notification('Ya has respondido a esta actividad.', 'info')
      } else {
        this.$router.push({
          name: 'Actividades',
          params: {
            actividadId: activityId,
            activityScheduleId
          }
        })
      }
    },

    async Notification (text, icon) {
      this.$swal({
        text,
        icon,
        confirmButtonText: 'OK',
        confirmButtonColor: '#898989'
      })
    }
  }
}
</script>

<style scoped>
.sombra-tarjeta {
  box-shadow: 0px 3px 1px -2px rgb(177, 177, 177),
    0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12) !important;
  border-radius: 15px;
  padding: 10px;
}

.actividad-card {
  border: 1px solid #ccc;
  padding: 10px;
  border-radius: 15px;
  margin-bottom: 10px;
  background-color: #ffffff;
}
</style>
