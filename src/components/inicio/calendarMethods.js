// import moment from 'moment'
import moment from 'moment-timezone'
export default {
  methods: {
    viewDay ({ date }) {
      if (!date) return
      this.focus = date
      this.type = 'day'
      this.$nextTick(() => {
        this.construirEventos()
        if (this.$refs.calendar) {
          this.$refs.calendar.checkChange()
        }
      })
    },
    getEventColor (event) {
      if (!event.id && event.id !== 0) {
        return event.color || 'grey'
      }
      if (event.id === 0) {
        return event.color || '#1976d2'
      }
      // Evaluaciones
      if (event.reviewId && ['Evaluacion', 'Evaluacion Final'].includes(event.tipoActividad)) {
        return '#9c27b0' // Púrpura
      }
      // Actividades con subida de archivos
      if (['Taller', 'Practica', 'Calificacion'].includes(event.tipoActividad)) {
        return '#ff9800' // Naranja
      }
      // SCORM/WBT
      if (['scorm_wbt', 'scorm_evaluacion'].includes(event.tipoActividad)) {
        return '#607d8b' // Gris azulado
      }
      return event.color || 'grey'
    },
    getEventName (event) {
      const nombre = event.name || event.title || 'Actividad'
      let badge = ''
      if (event.reviewId && ['Evaluacion', 'Evaluacion Final'].includes(event.tipoActividad)) {
        badge = '[EVAL] '
      } else if (['Taller', 'Practica', 'Calificacion'].includes(event.tipoActividad) && event.adjuntar === 1) {
        badge = '[ENTR] '
      } else if (['scorm_wbt', 'scorm_evaluacion'].includes(event.tipoActividad)) {
        badge = '[SCORM] '
      }
      if (event.start && this.type !== 'month') {
        const m = moment(event.start)
        if (m.isValid()) {
          return `${m.format('HH:mm')} ${badge}${nombre}`
        }
      }
      return `${badge}${nombre}`
    },
    formatFecha (fecha) {
      if (!fecha) return ''
      return moment(fecha).format('DD/MM HH:mm')
    },
    irActividad (event) {
      this.selectedOpen = false
      this.verificarActividad(event)
    },
    setToday () {
      this.focus = ''
    },
    prev () {
      this.$refs.calendar.prev()
    },
    next () {
      this.$refs.calendar.next()
    },
    showEvent ({ nativeEvent, event }) {
      this.selectedEvent = event
      this.selectedElement = nativeEvent.target
      this.selectedOpen = true
      if (event.reviewId && ['Evaluacion', 'Evaluacion Final'].includes(event.tipoActividad)) {
        event.nombreTipo = 'Evaluación'
      } else if (['Taller', 'Practica', 'Calificacion'].includes(event.tipoActividad)) {
        event.nombreTipo = event.tipoActividad
      } else if (['scorm_wbt', 'scorm_evaluacion'].includes(event.tipoActividad)) {
        event.nombreTipo = 'SCORM'
      } else {
        event.nombreTipo = event.tipoActividad || 'Actividad'
      }
      nativeEvent.stopPropagation()
    },
    horaLocal (fechaColombia) {
      if (!fechaColombia) return null
      const fechaUTC = moment.tz(fechaColombia, 'America/Bogota')
      const zonaHorariaUsuario = Intl.DateTimeFormat().resolvedOptions().timeZone
      return fechaUTC.tz(zonaHorariaUsuario).format('YYYY-MM-DD HH:mm:ss')
    },
    horaLocalISO (fechaColombia) {
      if (!fechaColombia) return null
      const fechaUTC = moment.tz(fechaColombia, 'America/Bogota')
      const zonaHorariaUsuario = Intl.DateTimeFormat().resolvedOptions().timeZone
      return fechaUTC.tz(zonaHorariaUsuario).format('YYYY-MM-DDTHH:mm:ss')
    },
    updateRange () {
      if (this.datos && this.datos.actividadListarData) {
        this.construirEventos()
      } else {
        const data = JSON.parse(localStorage.getItem('eventos')) || {}
        if (
          Array.isArray(data.actividadListarData?.data) &&
          Array.isArray(data.actividadCursosData?.data)
        ) {
          this.construirEventos(data)
        }
      }
    },
    construirEventos (dataSource) {
      let data
      if (dataSource) {
        data = dataSource
      } else if (this.datos && !Array.isArray(this.datos) && this.datos.actividadListarData) {
        data = this.datos
      } else {
        data = JSON.parse(localStorage.getItem('eventos')) || {}
      }

      if (
        !Array.isArray(data.actividadListarData?.data) ||
        !Array.isArray(data.actividadCursosData?.data)
      ) {
        return
      }

      const eventosGuardados = [
        ...data.actividadListarData.data,
        ...data.actividadCursosData.data
      ]
      // Deduplicar
      const unicos = new Map()
      eventosGuardados.forEach(el => {
        const key = el.activity_id !== 0
          ? `act_${el.activity_schedule_id}`
          : `crs_${el.schedule_id}`
        if (!unicos.has(key)) {
          unicos.set(key, el)
        }
      })
      const events = Array.from(unicos.values()).map((el) => {
        const horaLocalStart = this.horaLocalISO(el.desde || el.hasta)
        const horaLocalEnd = this.horaLocalISO(el.hasta)
        const eventName = el.activity_id !== 0
          ? (el.activity || '').toString().toUpperCase()
          : `${(el.type || '').toUpperCase()} - ${(el.course || 'Curso').toUpperCase()}`
        return {
          name: eventName,
          start: horaLocalStart,
          end: horaLocalEnd,
          color: el?.color || 'grey',
          id: el.activity_id,
          activity_id: el.activity_schedule_id,
          shedule: el.schedule_id,
          finalizado: el.finalizado,
          asistencia: el.asistencia,
          type: el.type,
          link: el.link_aula_virtual,
          startPLataforma: el.hasta,
          endPLataforma: el.hasta,
          reviewId: el.reviewId || null,
          tipoActividad: el.tipoActividad || el.tipo || '',
          adjuntar: el.adjuntar ?? 0
        }
      })
      this.$set(this, 'events', events)
    },
    verificarActividad (event) {
      if (event.id === 0 && event.type === 'VCT') {
        this.validarAccesoCursoVct(event)
        return
      }

      if (event.id === 0 && event.type !== 'VCT') {
        this.$router.push({
          name: 'Curso',
          params: { cursoId: event.shedule }
        })
        return true
      }
      const now = new Date()
      const actividadVencida = new Date(event.end) < now
      const actividadRespondida = event.respondio === 'SI'

      // Evaluación
      if (event.reviewId && ['Evaluacion', 'Evaluacion Final'].includes(event.tipoActividad)) {
        this.$router.push(`/evaluacion/${event.activity_id}`)
        return
      }

      // Subir evidencia
      if (['Taller', 'Practica', 'Calificacion'].includes(event.tipoActividad) && event.adjuntar === 1) {
        this.$router.push(`/entregar-actividad/${event.activity_id}`)
        return
      }

      // SCORM - abrir visor en nueva ventana
      if (['scorm_wbt', 'scorm_evaluacion'].includes(event.tipoActividad)) {
        this.abrirScormCalendar(event)
        return
      }

      if (actividadVencida) {
        this.Notification('La actividad ya venció.', 'info')
      } else if (actividadRespondida) {
        this.Notification('Ya has respondido a esta actividad.', 'info')
      } else {
        this.$router.push({
          name: 'Actividades',
          params: {
            actividadId: event.id,
            activityScheduleId: event.activity_id
          }
        })
      }
    },
    rnd (a, b) {
      return Math.floor((b - a + 1) * Math.random()) + a
    },
    async abrirScormCalendar (event) {
      this.selectedOpen = false
      this.$router.push(`/scorm-viewer/${event.activity_id}`)
    },
    Notification (text, icon) {
      this.$swal({
        text,
        icon,
        confirmButtonText: 'OK',
        confirmButtonColor: '#ccc'
      })
    },
    async validarAccesoCursoVct (event) {
      if (event.type !== 'VCT') {
        return true
      }

      if (event.finalizado === 1) {
        this.Notification('El curso ya finalizó. No se permite el acceso.', 'info')
        return false
      }

      const fechaInicial = new Date(event.end)
      const fechaActual = new Date()
      const fechaInicialSinZona = new Date(
        fechaInicial.getFullYear(),
        fechaInicial.getMonth(),
        fechaInicial.getDate(),
        fechaInicial.getHours(),
        fechaInicial.getMinutes(),
        fechaInicial.getSeconds()
      )

      const fechaActualSinZona = new Date(
        fechaActual.getFullYear(),
        fechaActual.getMonth(),
        fechaActual.getDate(),
        fechaActual.getHours(),
        fechaActual.getMinutes(),
        fechaActual.getSeconds()
      )
      const diferenciaEnMilisegundos = fechaInicialSinZona - fechaActualSinZona
      const diferenciaEnMinutos = diferenciaEnMilisegundos / 60000
      if (diferenciaEnMinutos <= -20 && event.asistencia !== 2) {
        this.Notification('El curso ya comenzó, el acceso ya no está permitido. Le recordamos que el acceso al curso es máximo 20 minutos después de la hora de inicio.', 'info')
        return false
      } else if (diferenciaEnMinutos > 15 && event.asistencia !== 2) {
        this.Notification('Usted puede acceder al curso faltando 15 minutos.', 'info')
        return false
      }
      this.$router.push({
        name: 'Curso',
        params: { cursoId: event.shedule }
      })
    }

  }
}
