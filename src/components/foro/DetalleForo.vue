<template>
  <v-card
    v-if="Foro && Foro.mensajes && Foro.mensajes.length > 0"
    class="fill-height d-flex flex-column"
  >
    <!-- Contenido principal de la tarjeta -->
    <v-card-title>{{
      Foro && Foro.nombre_foro ? Foro.nombre_foro.toUpperCase() : ""
    }}</v-card-title>
    <v-card-subtitle>
      {{ Foro && Foro.descripcion ? Foro.descripcion : ""}}
    </v-card-subtitle>
    <v-card-subtitle>RESPUESTAS</v-card-subtitle>

    <!-- v-card-text con scroll -->
    <v-card-text class="overflow-y-auto">
      <v-list subheader three-line>
        <!-- Iterar solo si hay mensajes -->
        <v-list-item v-for="mensaje in mensajesFiltrados" :key="mensaje.id">
          <v-list-item-content>
            <v-list-item-title class="comentario-usuario">
              {{ mensaje.usuario ? mensaje.usuario.toUpperCase() : "" }}
            </v-list-item-title>
            <v-list-item-subtitle class="comentario">{{ mensaje.mensaje }}</v-list-item-subtitle>
            <v-list-item-subtitle class="comentario fecha">{{ mensaje.fecha }}</v-list-item-subtitle>
            <v-divider style="width: 100%"></v-divider>
            <div class="botones-comentar">
              <!-- Modal de Comentarios -->
              <v-dialog v-model="mostrarModal[mensaje.id]" max-width="600">
                <template v-slot:activator="{ on }">
                  <v-btn small class="mr-2" @click="verComentarios(mensaje)" v-on="on">Comentarios ({{ mensaje.cantidad_comentarios }})</v-btn>
                </template>

                <v-card>
                  <v-card-title>Comentarios</v-card-title>
                  <v-divider></v-divider>
                  <v-card-text>
                    <!-- Iterar sobre los comentarios -->
                    <v-list>
                      <v-list-item v-for="comentario in Coment" :key="comentario.id">
                        <v-list-item-content>
                          <v-list-item-title :style="{ fontWeight: 'bold' }">{{ comentario.usuario.toUpperCase() }}</v-list-item-title>
                          <v-list-item-subtitle>{{ comentario.comentario }}</v-list-item-subtitle>
                          <v-list-item-subtitle>{{ comentario.fecha_creacion }}</v-list-item-subtitle>
                          <v-divider style="width: 100%"></v-divider>
                        </v-list-item-content>
                      </v-list-item>
                    </v-list>
                  </v-card-text>
                  <v-divider style="width: 100%"></v-divider>
                  <v-card-actions>
                    <v-btn color="primary" text @click="mostrarModal[mensaje.id] = false">Cerrar</v-btn>
                  </v-card-actions>
                </v-card>
              </v-dialog>

              <!-- Modal de enviar Comentario -->
              <v-dialog v-model="mostrarModalComentario[mensaje.id]" max-width="600">
                <template v-slot:activator="{ on }">
                  <v-btn small class="ml-auto" v-on="on" @click="setMensajeId(mensaje.id)">Comentar</v-btn>
                </template>

                <v-card>
                  <v-card-title class="com">{{ mensaje.mensaje }}</v-card-title>
                  <v-divider></v-divider>
                  <v-card-text>
                    <!-- Campo oculto para almacenar el mensajeid -->
                    <input type="hidden" id="mensajeIdInput" v-model="mensajeIdInput">
                    <v-textarea v-model="nuevoComentario" label="Escriba su comentario" rows="3"></v-textarea>
                  </v-card-text>
                  <v-divider style="width: 100%"></v-divider>
                  <v-card-actions>
                    <v-btn color="primary" @click="enviarComentario">Enviar</v-btn>
                    <v-btn text @click="mostrarModalComentario[mensaje.id] = false">Cancelar</v-btn>
                  </v-card-actions>
                </v-card>
              </v-dialog>
            </div>
            <v-divider></v-divider>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-card-text>

    <!-- Pie de la tarjeta (footer) -->
    <v-card-actions class="mt-0">
      <v-form class="fill-width">
        <v-container>
          <v-row>
            <v-col cols="12" class="mb-0 pb-0">
              <v-textarea
                filled
                height="100"
                autocomplete="Responder..."
                label="Responder"
                hide-details
                v-model="nuevoMensaje"
              ></v-textarea>
            </v-col>
            <v-col cols="12" class="pt-3">
              <v-btn class="bgPrimary texto-btn-ver fill-width" @click="enviarRespuesta()">Publicar</v-btn>
            </v-col>
          </v-row>
        </v-container>
      </v-form>
    </v-card-actions>
  </v-card>

  <!-- Mostrar detalles del foro incluso si no hay mensajes -->
  <v-card v-else>
    <v-card-title>{{
      Foro && Foro.nombre_foro ? Foro.nombre_foro.toUpperCase() : ""
    }}</v-card-title>
    <v-card-subtitle>
      {{ Foro && Foro.descripcion ? Foro.descripcion : ""}}
    </v-card-subtitle>
    <v-card-subtitle>RESPUESTAS</v-card-subtitle>

    <v-card-text class="overflow-y-auto max-height">
      <v-list subheader three-line>
        <v-list-item>No hay mensajes disponibles en este foro.</v-list-item>
      </v-list>
    </v-card-text>
  </v-card>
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
      Coment: [],
      mostrarModalComentario: {},
      nuevoComentario: '',
      ForoService: {},
      mensajeSeleccionado: null,
      showIntersect: false,
      nuevoMensaje: '',
      mensajeIdInput: null,
      mostrarModal: {}
    }
  },
  computed: {
    mensajesFiltrados () {
      return this.Foro.mensajes.filter(mensaje => mensaje.mensaje)
    }
  },
  async mounted () {
    this.cargarDetalles()
  },
  methods: {
    setMensajeId (mensajeId) {
      this.mensajeIdInput = mensajeId
    },
    async cargarDetalles () {
      try {
        const foroId = this.$route.params.foroId
        const foroService = new ForoService(axios)
        const detalles = await foroService.ObtenerDetalles(foroId)
        this.Foro = detalles.data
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
    },
    async verComentarios (mensaje) {
      try {
        this.mensajeSeleccionado = mensaje
        const foroService = new ForoService(axios)
        const detallesComentarios = await foroService.ObtenerComentarios(mensaje.id)
        this.Coment = detallesComentarios
        this.$set(this.mostrarModal, mensaje.id, true)
      } catch (error) {
        console.error('Error al cargar los comentarios:', error.message)
      }
    },
    async enviarComentario () {
      try {
        if (!this.nuevoComentario.trim()) {
          throw new Error('El comentario no puede estar vacío')
        }
        const mensajeId = this.mensajeIdInput
        const contenidoComentario = this.nuevoComentario

        const foroService = new ForoService(axios)
        await foroService.comentar(mensajeId, contenidoComentario)
        this.$set(this.mostrarModalComentario, mensajeId, false)
        this.nuevoComentario = ''
        this.cargarDetalles()
      } catch (error) {
        console.error('Error al enviar el comentario:', error.message)
      }
    }
  }
}
</script>

<style scoped>
#user {
  color: #d6d5d5;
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
  max-height: none;
  overflow-y: auto;
}
.message-input {
  padding-top: 10px;
}
.fecha {
    font-size: 0.8em;
    color: grey;
    margin-top: 5px;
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

.fill-width {
  width: 100%;
}

.max-height {
  max-height: 500px;
}

.overflow-y-auto {
  overflow-y: auto;
}

.comentario-usuario {
  font-size: 14px;
  font-weight: bold;
}

.comentario {
  white-space: normal !important;
  overflow-y: auto;
  max-height: none;
  display: block !important;
}
.botones-comentar {
  height: 7vh;
  display: flex;
  align-items: center;
}

.botones-comentar .v-btn {
  font-size: 12px;
  padding: 4px 8px;
  background-color: #b3aeae;
}
.v-dialog .v-card {
  border-radius: 10px;
}
.com{
  font-size: 0.8em;
  font-style: italic;
}
</style>
