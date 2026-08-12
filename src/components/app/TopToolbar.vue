<template>
  <div>
    <v-navigation-drawer app fixed v-model="showMenu">
      <v-list dense>
        <!-- <v-list-item @click="doNothing">
          <v-list-item-action>
            <v-icon>mdi-home</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title>Inicio</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-list-item @click="doNothing">
          <v-list-item-action>
            <v-icon>mdi-library</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title>Biblioteca</v-list-item-title>
          </v-list-item-content>
        </v-list-item>

        <v-list-item @click="doNothing">
          <v-list-item-action>
            <v-icon>mdi-logout</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title>Salir</v-list-item-title>
          </v-list-item-content>
        </v-list-item> -->

        <v-list-item
          v-for="item in menuItems"
          :key="item.label"
          :to="item.route"
          tag="a"
          exact
        >
          <v-list-item-action>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title>{{ item.label }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
    <v-app-bar app fixed dark color="bgPrimary">
      <v-app-bar-nav-icon @click.stop="toggleMenu"></v-app-bar-nav-icon>
      <v-toolbar-title>{{ currentRouteName }}</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn icon @click="mostrarNotificacion" v-if="mostrarEncuesta">
  <v-badge color="red" content="1" overlap>
    <v-icon color="white" small>mdi-bell-alert</v-icon>
  </v-badge>
</v-btn>

<v-toolbar-title
  v-if="encuestaMsg && encuestaMsg.status_id === 1"
  class="texto-capitalizado"
>
  {{ encuestaMsg.encuesta }}
</v-toolbar-title>

      <v-toolbar-title
        class="texto-capitalizado"
        v-if="currentRouteName != 'Archivos'">{{ datosPerfil.nombre_completo }}</v-toolbar-title>
      <v-toolbar-title @click="Retroceder">
        <v-icon>mdi-arrow-left-thick</v-icon>
      </v-toolbar-title>
    </v-app-bar>
    <v-dialog v-model="mostrarDialogoEncuesta" max-width="400px">
  <v-card>
    <v-card-title class="headline">Encuesta pendiente</v-card-title>
    <v-card-text>
      Tienes una encuesta pendiente por realizar. Por favor, ingresa desde un computador para completarla.
    </v-card-text>
    <v-card-actions>
      <v-spacer></v-spacer>
      <v-btn color="primary" text @click="mostrarDialogoEncuesta = false">
        Cerrar
      </v-btn>
    </v-card-actions>
  </v-card>
</v-dialog>
  </div>
</template>
<script>
import { mapState } from 'vuex'
import EncuestaServices from '@/services/Encuesta.ts'
import axios from '@/utils/axios'
export default {
  data () {
    return {
      showMenu: false,
      currentRouteName: null,
      encuestaMsg: null,
      mostrarEncuesta: false,
      mostrarDialogoEncuesta: false,
      menuItems: [
        { label: 'Inicio', icon: 'mdi-home', route: '/' },
        { label: 'Biblioteca', icon: 'mdi-library', route: '/biblioteca' },
        { label: 'Foro', icon: 'mdi-chat', route: '/foro' },
        { label: 'Mis videos', icon: 'mdi-movie-open-play', route: '/videws' },
        { label: 'Actividades', icon: 'mdi-book', route: '/totalActividades' },
        { label: 'Circulares', icon: 'mdi-longitude', route: '/circular' },
        { label: 'Perfil', icon: 'mdi-account', route: '/perfil' },
        { label: 'Salir', icon: 'mdi-logout', route: '/salir' }
      ]
    }
  },
  computed: {
    ...mapState('usuario', ['datosPerfil'])
  },
  watch: {
    $route () {
      this.currentRouteName = this.$route.name
    }
  },
  created () {
    this.currentRouteName = this.$route.name
    this.getEncuesta()
  },
  methods: {
    toggleMenu () {
      this.showMenu = !this.showMenu
      console.log(this.$options.name)
    },
    doNothing () {
      console.log(this.$router.name)
      console.log('enviamos la ruta')
    },
    async getEncuesta () {
      try {
        const Encuesta = new EncuestaServices(axios)
        const { data } = await Encuesta.Listar()
        if (data) {
          this.encuestaMsg = data[0]
          this.mostrarEncuesta = true
        }
      } catch (error) {
        console.error('Error al obtener encuestas:', error)
      }
    },
    mostrarNotificacion () {
      this.mostrarDialogoEncuesta = true
      this.mostrarEncuesta = false
    },
    async Retroceder () {
      this.$router.go(-1)
    }
  }
}
</script>
<style>
.texto-capitalizado {
  text-transform: capitalize;
}
</style>
