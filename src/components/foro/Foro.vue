<template>
  <v-container>
    <v-list-item v-if="loading" color="p-0">
      <v-list-item-content>Cargando...</v-list-item-content>
    </v-list-item>

    <v-list-item v-else color="p-0" style="padding: 0">
      <v-list-item-content v-if="!datos || datos.length === 0">
        No hay foros disponibles.
      </v-list-item-content>

      <v-row v-else>
        <v-col v-for="(item, index) in datos" :key="index" cols="12">
          <v-card class="sombra-tarjeta">
            <v-card-title class="title-foro" @click="verDetalle(item)">
              {{ item?.foro_name.toUpperCase() || "N/A" }}
            </v-card-title>
            <v-card-subtitle class="text-small-bold">
              CREADO POR {{ item?.full_name }} -
              {{ item.date_creation.substring(0, 10) }}
            </v-card-subtitle>
            <v-card-text>
              {{ item.descripcion }}
            </v-card-text>
            <v-divider style="width: 100%"></v-divider>
            <v-card-actions>
              <!-- <v-btn class="bgPrimary texto-btn-ver" @click="verDetalle(item)">Ingresar al foro <v-icon>mdi-arrow-right</v-icon></v-btn> -->
              <btn-likes @verDetalle="verDetalle(item)"></btn-likes>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </v-list-item>
  </v-container>
</template>

<script>
import ForoService from '@/services/Foro.ts'
import axios from '@/utils/axios'
import btnLikes from '@/components/foro/BtnNavegacion'

export default {
  name: 'ForoChat',
  data () {
    return {
      loading: false,
      datos: [],
      ForoService: new ForoService(axios)
    }
  },
  async mounted () {
    this.getData()
  },
  methods: {
    async getData () {
      try {
        this.loading = true
        const { data } = await this.ForoService.Listar()
        this.datos = data
        this.loading = false
      } catch (error) {
        console.error('Error al obtener foros:', error)
      } finally {
        this.loading = false
      }
    },
    async verDetalle (item) {
      try {
        console.log('Información detallada del foro:', {
          foro_id: item.foro_id,
          foro_name: item.foro_name,
          Image: item.Image
        })

        this.$router.push({
          name: 'Foro',
          params: { foroId: item.foro_id }
        })
      } catch (error) {
        console.error('Error al obtener detalles del foro:', error.message)
      }
    }
  },
  components: {
    btnLikes
  }
}
</script>

<style scoped>
.v-card__actions {
  padding: 0;
}
.v-card__title {
  color: rgb(0, 0, 0) !important;
}
.card {
  border: 1px solid #ccc;
  padding: 10px;
  margin-bottom: 10px;
}

.headline {
  color: aliceblue;
}
.foro-list {
  background-size: cover;
  background-color: rgb(177, 177, 177);
}

.card {
  border: 1px solid #ccc;
  padding: 10px;
  margin-bottom: 10px;
}

.headline {
  color: aliceblue;
}
.uppercase-text {
  text-transform: uppercase;
}
.sombra-tarjeta {
  box-shadow: 0px 3px 1px -2px rgb(177, 177, 177),
    0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12) !important;
  border-radius: 15px;
}

.text-small-bold {
  font-size: 10px;
  font-weight: bold;
}

.title-foro {
  cursor: pointer;
}
</style>
