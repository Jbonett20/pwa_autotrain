<template>
  <v-row style="margin-top: 16px">
    <v-card
      v-if="Foro && Foro.mensajes && Foro.mensajes.length > 0"
      class="mx-auto"
      max-width="800"
    >
      <v-list-item>
        <v-list-item-content>
          <v-list-item-title
            class="headline"
            style="text-transform: uppercase; font-weight: bold"
            >{{ Foro && Foro.nombre_foro }}</v-list-item-title
          >
          <v-list-item-subtitle
            >Fecha de creación:
            {{ Foro && Foro.fecha_creacion }}</v-list-item-subtitle
          >
        </v-list-item-content>
      </v-list-item>
    </v-card>

    <!-- Sección 2: Mensajes -->
    <v-card
      v-if="Foro && Foro.mensajes"
      class="mx-auto"
      max-width="800"
      style="margin-top: 16px; background-color: rgba(235, 234, 227, 0.877)"
    >
      <v-list-item>
        <v-list-item-content>
          <div class="message-container">
            <v-list>
              <v-list-item-group>
                <v-list-item
                  v-for="mensaje in Foro.mensajes"
                  :key="mensaje.id"
                  style="background-color: rgba(235, 234, 227, 0.877)"
                >
                  <v-card class="message-card">
                    <v-card-text>
                      <v-list-item-content>
                        <v-row align="center">
                          <!-- Columna 1: Icono -->
                          <v-col cols="1">
                            <v-icon size="24">
                              {{ mensaje.imagen ? "" : "mdi-account-circle" }}
                            </v-icon>
                            <v-img
                              v-if="mensaje.userImage"
                              :src="mensaje.userImage"
                              alt="User Image"
                              width="24"
                              height="24"
                            ></v-img>
                          </v-col>
                          <!-- Columna 2: Información del mensaje -->
                          <v-col cols="11">
                            <v-list-item-title
                              class="message-username, uppercase-text"
                              style="
                                color: rgb(15, 157, 240);
                                font-weight: bold;
                              "
                              >{{ mensaje.usuario }}</v-list-item-title
                            >
                            <v-list-item-subtitle style="font-weight: bold">{{
                              mensaje.mensaje
                            }}</v-list-item-subtitle>
                            <v-list-item-subtitle
                              class="message-timestamp"
                              style="
                                font-size: smaller;
                                font-weight: bold;
                                text-align: right;
                              "
                              >{{ mensaje.fecha }}</v-list-item-subtitle
                            >
                          </v-col>
                        </v-row>
                      </v-list-item-content>
                    </v-card-text>
                  </v-card>
                </v-list-item>
              </v-list-item-group>
            </v-list>
          </div>
        </v-list-item-content>
      </v-list-item>
    </v-card>
    <!-- Sección 3: Área de entrada de mensajes -->
    <v-card
      class="mx-auto"
      max-width="800"
      style="margin-top: 16px; background-color: rgba(235, 234, 227, 0.877)"
    >
      <v-list-item>
        <v-list-item-content>
          <div class="message-input">
            <v-list-item>
              <v-list-item-content>
                <textarea
                  v-model="nuevoMensaje"
                  placeholder="Responder..."
                  class="textarea-style"
                  style="
                    height: 120px;
                    padding-top: 20px;
                    background-color: white;
                  "
                ></textarea>
              </v-list-item-content>
            </v-list-item>
          </div>
        </v-list-item-content>
      </v-list-item>
      <v-list-item>
        <v-list-item-content>
          <v-btn
            @click="enviarRespuesta()"
            color="primary"
            class="fill-height"
            style="width: 90%"
            >Publicar</v-btn
          >
        </v-list-item-content>
      </v-list-item>
    </v-card>
  </v-row>
</template>

<script>
import axios from '@/utils/axios'
import ForoService from '@/services/Foro.ts'

export default {
  name: 'DetalleForo',
  data () {
    return {
      loading: false,
      Foro: {},
      ForoService: {},
      showIntersect: false,
      nuevoMensaje: ''
    }
  },
  async mounted () {
    this.cargarDetalles()
  },
  methods: {
    async cargarDetalles () {
      try {
        const foroId = this.$route.params.foroId
        const foroService = new ForoService(axios)
        const detalles = await foroService.ObtenerDetalles(foroId)
        this.Foro = detalles.data
        console.log(detalles.data)
      } catch (error) {
        console.error('Error al cargar detalles del foro:', error.message)
      }
    },
    async enviarRespuesta () {
      try {
        const foroId = this.$route.params.foroId
        const contenidoMensaje = this.nuevoMensaje

        const foroService = new ForoService(axios)
        await foroService.EnviarMensaje(foroId, contenidoMensaje)

        const detalles = await foroService.ObtenerDetalles(foroId)
        this.Foro = detalles.data

        this.nuevoMensaje = ''
      } catch (error) {
        console.error('Error al cargar la respuesta:', error.message)
      }
    }
  }
}
</script>

<style scoped>
#user {
  color: blue;
}
.uppercase-text {
  text-transform: uppercase;
}
.heard {
  background-color: #d6d5d5;
}
.card {
  border: 10px solid #f2f3f3;
  padding: 10px;
  border-radius: 10px;
  margin-bottom: 10px;
  background-color: #f0f9ff;
}

.no-mensajes {
  font-style: italic;
  color: #888;
}
.uppercase-text {
  text-transform: uppercase;
}

.message-username {
  font-weight: bold;
}

.message-timestamp {
  color: #666;
}

.message-content {
  word-break: break-word;
  white-space: pre-wrap;
  background-color: rgb(218, 232, 245);
  border-radius: 10px;
  padding: 8px;
  font-weight: bold;
}
.message-container {
  max-height: 300px;
  overflow-y: auto;
}

.message-input {
  padding-top: 10px;
}
/* Estilos  para el aspecto de chat */
.v-list-item__subtitle {
  color: #666;
}

.v-text-field__slot input {
  border-radius: 20px;
  border: 1px solid #ccc;
}

.v-btn {
  border-radius: 20px;
}
.font {
  background-color: rgba(235, 234, 227, 0.877);
}
.message-card {
  width: 90%;
  margin: 0 auto;
  border: 1px solid #ddd;
  border-radius: 10px;
  margin-bottom: 10px;
  background-color: #fff;
}

.textarea-style {
  width: 100%;
  border-radius: 10px;
  border: 1px solid #ccc;
  padding: 8px;
}
</style>
