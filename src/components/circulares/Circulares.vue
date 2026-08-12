<template>
  <div>
    <v-container>
      <v-row v-if="datos.length > 0">
        <v-col v-for="circular in datos" :key="circular.newsletter_id" cols="12" md="4">
          <v-card class="bod">
            <v-card-title class="uppercase-text">{{ circular.title }}</v-card-title>
            <v-card-text style="font-size: 16px;" v-if="circular?.newsletter">
              {{ circular?.newsletter }}
            </v-card-text>
            <v-card-text>
              <v-row align="center">
                <v-col>
                  <v-btn @click="handleCardClick(circular)">ENTRAR</v-btn>
                </v-col>
                <v-col class="text-right">
                  <v-icon class="ml-1">mdi-eye</v-icon>
                  <v-col class="ml-2">VISITAS {{ circular.visits }}</v-col>
                </v-col>
              </v-row>
              <v-divider></v-divider>
              <div class="text-right">{{ formatFecha(circular.date_edition) }}</div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
      <v-row v-else-if="!loading">
        <v-col cols="12" class="text-center">
          <p>No hay circulares disponibles.</p>
        </v-col>
      </v-row>
      <v-row v-else>
        <v-col cols="12" class="text-center">
          <v-progress-circular indeterminate size="64"></v-progress-circular>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
import CircularServices from '@/services/Circulares.ts'
import Vue from 'vue'
import axios from '@/utils/axios'

export default Vue.extend({
  name: 'CircularesInfo',
  data () {
    return {
      loading: false,
      datos: [],
      CircularServices: {},
      page: 0,
      totalPage: '',
      showIntersect: false,
      userId: 123
    }
  },
  async mounted () {
    this.getData()
  },
  methods: {
    async getData () {
      try {
        this.loading = true
        this.CircularServices = new CircularServices(axios)
        const { data } = await this.CircularServices.Listar()
        this.datos = data
        console.log(data)
      } catch (error) {
        console.error('Error al obtener circulares:', error)
      } finally {
        this.loading = false
      }
    },
    async handleCardClick (circular) {
      try {
        if (!this.datos || this.datos.length === 0) {
          return
        }

        await this.CircularServices.visitas(circular.newsletter_id, this.userId)
        await this.getData()
        this.$router.push({ name: 'Circular', params: { id: circular.newsletter_id } })
      } catch (error) {
        console.error('Error al registrar visita:', error)
      }
    },
    formatFecha (fecha) {
      const date = new Date(fecha)
      return `Creada ${date.toLocaleDateString()}`
    }
  }
})
</script>

<style scoped>
.uppercase-text {
  text-transform: uppercase;
  word-break: break-word !important;
}

.ml-1 {
  padding: 5px;
  color: rgb(0, 0, 0);
}

.text-right {
  font-weight: bold;
}

.ml-2 {
  padding: 5px;
  color: rgb(0, 0, 0);
}

.bod {
  border: 1.5px solid #ccc;
  padding: 10px;
  margin-bottom: 10px;
  border-radius: 5px;
}
</style>
