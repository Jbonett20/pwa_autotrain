<template>
  <div>
    <div class="sombra-tarjeta"  v-if="showAlerta">
      <v-alert
        color="#474849cf"
        dark
        dense
        icon="mdi-school"
        prominent
      >
      El curso ya finalizo. Gracias
      </v-alert>
    </div>
    <div v-if="datos.type === 'VCT'">
        <div class="actividad-card">
          <h2 class="uppercase-text" style="color: #ccc;">{{ datos.course.toUpperCase() }}</h2>
          <p style="color: #060707;">Presione el enlace para tomar su asistencia</p>
          <a href="#" @click="handleLinkClick()">Entrar al link</a>
        </div>
    </div>

    <!-- Sección para Tipo ILT -->
    <div v-else-if="datos.type === 'ILT'">
      <div class="sombra-tarjeta">
        <div class="actividad-card">
          <h2 class="uppercase-text" style="color: #ccc;">CURSO {{ datos.type }}</h2>
          <h3  style="color: #ccc;"> {{ datos.course.toUpperCase() }}</h3>
          <v-divider style="width: 100%;"></v-divider>
          <p style="color: #060707;">Área: {{ datos.area }}</p>
          <p style="color: #060707;;">Profesor: {{ datos.first_name}} {{ datos.last_name}}</p>
          <p style="color: #060707;;">Fecha y hora de inicio del curso: {{ datos.hasta}}</p>
          <p style="color: #060707;;"> Fecha y hora de finalización del curso:  {{ datos.end_date}}</p>
          <p style="color: #060707;;"> Direccion:  {{ datos.address}}</p>
          <p style="color: #060707;;"> Lugar:  {{ datos.living }}</p>
        </div>
      </div>
    </div>

    <!-- Sección para Tipo MFR -->
    <div v-else-if="datos.type === 'MFR' && datos.finalizado === 1">
      <div class="sombra-tarjeta">
        <div v-for="actividad in info" :key="actividad.activity_id" class="actividad-card">
          <h2 class="uppercase-text" style="color: #ccc;">CURSO {{ actividad.type.toUpperCase() }}</h2>
          <h3  style="color: #ccc;"> {{ actividad.course.toUpperCase() }}</h3>
          <v-divider style="width: 100%;"></v-divider>
          <p style="color: #080808;">{{ actividad.activity.toUpperCase() }}</p>
          <p >Tipo de actividad: {{ actividad.tipo }}</p>
          <p >Vence:  {{ actividad.end_date }}</p>
          <p>Profesor: {{ actividad.profesor }}</p>
          <p>
            <v-divider style="width: 100%;"></v-divider>
          </p>

          <v-btn style="color: #474849;" class="light-gray-button" @click="verDetalleActividad(actividad.activity_id, actividad.activity_schedule_id)">Ir a la actividad</v-btn>
        </div>
      </div>
    </div>
    <div class="sombra-tarjeta"  v-else-if="datos.type === 'MFR' && datos.finalizado === 0">
      <v-alert
        color="#474849cf"
        dark
        dense
        icon="mdi-school"
        prominent
      >
      Las actividades no están activas
      </v-alert>
    </div>
  </div>
</template>

<script>
import axios from '@/utils/axios'
import Actividades from '@/services/Actividades'
import Inscripcion from '@/services/Inscripcion'

export default {
  name: 'DetalleCurso',

  data () {
    return {
      loading: false,
      datos: [],
      info: [],
      id: '',
      showAlerta: false
    }
  },

  async  mounted () {
    await this.getData()
    await this.getActividadesCurso()
    // if (this.datos.type === 'VCT' && this.datos.link_aula_virtual) {
    //   this.handleLinkClick(this.datos.module_id, this.datos.course_id, this.datos.schedule_id)
    // }
  },

  methods: {
    async getData () {
      this.id = this.$route.params.cursoId
      const activity = new Actividades(axios)
      const { data } = await activity.cursoid(this.id)
      this.datos = data
      console.log(this.datos)
    },

    async getActividadesCurso () {
      this.showAlerta = false
      if (this.datos.finalizado === 1 && this.datos.type !== 'MFR') {
        this.showAlerta = true
        this.datos.type = ''
        return
      }
      this.id = this.$route.params.cursoId
      const activity = new Actividades(axios)
      const { data } = await activity.actividadesCurso(this.id)
      this.info = data
    },

    verDetalleActividad (activityId, activityScheduleId) {
      this.$router.push({
        name: 'Actividades',
        params: {
          actividadId: activityId,
          activityScheduleId
        }
      })
    },

    async handleLinkClick () {
      try {
        const { link_aula_virtual: link } = this.datos
        if (!link) {
          this.Notification('No hay un enlace disponible', 'info')
          return
        }
        (this.datos.asistencia === 2) ? window.open(link, '_blank') : this.marcarAsistencia()
      } catch (error) {
        console.error('Error durante la inscripción:', error)
      }
    },
    async marcarAsistencia () {
      this.$swal({
        title: 'Marcar asistencia',
        text: 'Antes de continuar por favor confirme la asistencia.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, confirmar',
        cancelButtonText: 'No, confirmar',
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33'
      }).then(async (result) => {
        if (result.isConfirmed) {
          const { module_id: moduloId, course_id: cursoId, schedule_id: scheduleId, link_aula_virtual: link } = this.datos
          const inscripcionService = new Inscripcion(axios)
          await inscripcionService.inscripcion(moduloId, cursoId, scheduleId)
          window.open(link, '_blank')
        }
      })
    },
    redirigirAlInicio () {
      this.$router.push({ name: 'Inicio' })
    },
    Notification (text, icon) {
      this.$swal({
        text,
        icon,
        confirmButtonText: 'OK',
        confirmButtonColor: '#ccc'
      })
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
  box-shadow: 0px 3px 1px -2px #ccc,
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
.uppercase-text {
  text-transform: uppercase;
}
.light-gray-button {
  background-color: #161515;
  border-radius: 5px;
  color: #ffffff;
}
</style>
