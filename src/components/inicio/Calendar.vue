<template>
  <v-col cols="12">
    <p class="text-h5 text-center">CALENDARIO DE ACTIVIDADES</p>
    <v-sheet height="64">
      <v-toolbar flat>
        <v-btn outlined class="mr-4" color="grey darken-2" @click="setToday">
          Hoy
        </v-btn>
        <v-btn fab text small color="grey darken-2" @click="prev">
          <v-icon small> mdi-chevron-left </v-icon>
        </v-btn>
        <v-btn fab text small color="grey darken-2" @click="next">
          <v-icon small> mdi-chevron-right </v-icon>
        </v-btn>
        <v-toolbar-title v-if="$refs.calendar">
          {{ $refs.calendar.title }}
        </v-toolbar-title>
        <v-spacer></v-spacer>
        <v-menu bottom right>
          <template v-slot:activator="{ on, attrs }">
            <v-btn outlined color="grey darken-2" v-bind="attrs" v-on="on">
              <span>{{ typeToLabel[type] }}</span>
              <v-icon right> mdi-menu-down </v-icon>
            </v-btn>
          </template>
          <v-list>
            <v-list-item @click="type = 'day'">
              <v-list-item-title>Dia</v-list-item-title>
            </v-list-item>
            <v-list-item @click="type = 'week'">
              <v-list-item-title>Semana</v-list-item-title>
            </v-list-item>
            <v-list-item @click="type = 'month'">
              <v-list-item-title>Mes</v-list-item-title>
            </v-list-item>
            <v-list-item @click="type = '4day'">
              <v-list-item-title>4 Dias</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </v-toolbar>
    </v-sheet>
    <v-sheet height="650">
      <v-calendar
        ref="calendar"
        v-model="focus"
        color="primary"
        :events="events"
        :event-color="getEventColor"
        :event-name="getEventName"
        :type="type"
        :hide-day-header="false"
        :hide-header="false"
        :event-overlap-mode="type === 'month' ? 'stack' : 'column'"
        :event-overlap-threshold="60"
        :interval-height="40"
        @click:event="showEvent"
        @click:more="viewDay"
        @click:date="viewDay"
        @click:day="viewDay"
        @change="updateRange"
      ></v-calendar>
      <v-menu
        v-model="selectedOpen"
        :close-on-content-click="false"
        :activator="selectedElement"
        offset-x
        max-width="380"
      >
        <v-card v-if="selectedEvent" flat min-width="350px">
          <v-toolbar :color="selectedEvent.color || 'primary'" dark dense>
            <v-toolbar-title class="text-body-2 font-weight-bold">
              {{ selectedEvent.nombreTipo || selectedEvent.tipoActividad || 'Actividad' }}
            </v-toolbar-title>
          </v-toolbar>
          <v-card-text class="pt-3">
            <p class="text-subtitle-1 font-weight-bold mb-1">{{ selectedEvent.name }}</p>
            <p v-if="selectedEvent.start" class="text-caption mb-1">
              <v-icon small>mdi-clock-outline</v-icon>
              {{ formatFecha(selectedEvent.start) }} — {{ formatFecha(selectedEvent.end) }}
            </p>
            <v-chip
              v-if="selectedEvent.reviewId"
              small
              color="purple"
              dark
              class="mt-1"
            >Evaluación</v-chip>
            <v-chip
              v-else-if="['Taller', 'Practica', 'Calificacion'].includes(selectedEvent.tipoActividad)"
              small
              color="orange"
              dark
              class="mt-1"
            >{{ selectedEvent.tipoActividad }}</v-chip>
          </v-card-text>
          <v-card-actions>
            <v-spacer />
            <v-btn text @click="selectedOpen = false">Cerrar</v-btn>
            <v-btn color="primary" text @click="irActividad(selectedEvent)">Ir</v-btn>
          </v-card-actions>
        </v-card>
      </v-menu>
    </v-sheet>
  </v-col>
</template>

<script>
import calendarMethods from '@/components/inicio/calendarMethods.js'
import { mapState } from 'vuex'

export default {
  name: 'calendarPage',
  mixins: [calendarMethods],
  data () {
    return {
      focus: '',
      type: 'month',
      typeToLabel: {
        month: 'Month',
        week: 'Week',
        day: 'Day',
        '4day': '4 Days'
      },
      selectedEvent: { name: '' },
      selectedElement: null,
      selectedOpen: false,
      events: []
    }
  },
  computed: {
    ...mapState('calendario', ['datos'])
  },
  async mounted () {
    await this.$refs.calendar.checkChange()
  }
}
</script>

<style scoped>
.v-toolbar__title {
  text-transform: capitalize;
}

::v-deep .v-event[style*="background-color: rgb(162, 204, 245)"],
::v-deep .v-event[style*="background-color: rgb(162, 204, 245)"] .white--text,
::v-deep
  .v-event[style*="background-color: rgb(162, 204, 245)"]
  .v-event-summary,
::v-deep .v-event[style*="background-color: rgb(162, 204, 245)"] strong {
  color: black !important;
}

/* O para Vue 3 */
:deep(.v-event[style*="background-color: rgb(162, 204, 245)"]),
:deep(.v-event[style*="background-color: rgb(162, 204, 245)"] .white--text),
:deep(.v-event[style*="background-color: rgb(162, 204, 245)"] .v-event-summary),
:deep(.v-event[style*="background-color: rgb(162, 204, 245)"] strong) {
  color: black !important;
}
</style>
