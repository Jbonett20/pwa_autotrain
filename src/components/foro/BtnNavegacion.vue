<template>
  <v-card flat>
    <v-card-text>
      <v-container fluid class="pa-0">
        <v-row>
          <!-- Botón de Like -->
          <v-col cols="4" sm="4">
            <v-btn icon color="pink" class="custom-btn">
              <v-icon class="black--text">mdi-thumb-up</v-icon>
            </v-btn>
          </v-col>

          <!-- Botón de Comentario -->
          <v-col cols="4" sm="4">
            <v-btn icon color="indigo" class="custom-btn" @click="verDetalle(item)">
              <v-icon class="black--text">mdi-comment</v-icon>
            </v-btn>
          </v-col>

          <!-- Botón de Compartir -->
          <v-col cols="4" sm="4">
            <v-btn icon color="green" class="custom-btn">
              <v-icon class="black--text">mdi-share-variant</v-icon>
            </v-btn>
          </v-col>
        </v-row>
      </v-container>
    </v-card-text>
  </v-card>
</template>
<script>
import axios from '@/utils/axios'
import ForoService from '@/services/Foro.ts'

export default {
  name: 'DetalleForoLikes',
  data () {
    return {
    }
  },
  methods: {
    async verDetalle () {
      this.$emit('verDetalle')
    }
  }
}
</script>
