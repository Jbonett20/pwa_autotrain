<template>
  <v-row>
    <v-col m-0 p-0 v-for="el in datos" :key="el.usuarioid">
      <v-card class="mx-auto" tile>
        <v-img height="200" class="img_banner" src="../../assets/fondoperfil.jpg"></v-img>
        <v-row style="margin: 2.5%; position: absolute; top: 150px; width: 95%">
          <v-list-item>
            <v-list-item-avatar size="100">
              <img :src="el.image" alt="John" />
            </v-list-item-avatar>
            <v-list-item-content>
              <div class="separator title">
                <h5>{{ el.nombre_completo.toUpperCase() }}</h5>
              </div>
              <h6>{{ el.dealer }} | {{ el.education }}</h6>
            </v-list-item-content>
          </v-list-item>
          <!-- testeando -->
          <v-flex xs12 sm12 md12>
            <v-card class="card-datos">
              <v-card-text class="items-separator">
                <v-row>
                  <div class="colum-flex">
                    <v-icon color="grey darken-2">fingerprint</v-icon>
                    <v-subheader class="texto-titulo">Identificación:</v-subheader>
                    <h3>{{ el.identification }}</h3>
                  </div>
                </v-row>
                <v-divider inset></v-divider>
                <div class="divider"></div>
                <v-row>
                  <div class="colum-flex">
                    <v-icon color="grey darken-2">email</v-icon>
                    <v-subheader class="texto-titulo">E-mail:</v-subheader>
                    <h5>{{ el.email }}</h5>
                  </div>
                </v-row>
                <v-divider inset></v-divider>
                <div class="divider"></div>
                <v-row>
                  <div class="colum-flex">
                    <v-icon color="grey darken-2">mdi-flag</v-icon>
                    <v-subheader class="texto-titulo">País</v-subheader>
                    <h3>{{ el.region }}</h3>
                    <v-subheader class="texto-titulo">Genero</v-subheader>
                    <h3>{{ el.gender === 1 ? "MASCULINO" : "FEMENINO" }}</h3>
                  </div>
                </v-row>
                <v-divider inset></v-divider>
                <div class="divider"></div>
                <v-row>
                  <div class="colum-flex">
                    <v-icon color="grey darken-2">mdi-phone</v-icon>
                    <v-subheader class="texto-titulo">Teléfono</v-subheader>
                    <div v-if="el.phone > 0">
                      <h3>{{ el.indicativo }} {{ el.phone }}</h3>
                    </div>
                    <div v-else>
                      <h3>{{ el.phone }}</h3>
                    </div>
                    <v-subheader class="texto-titulo">Estado</v-subheader>
                    <v-chip class="ma-2" x-small :color="el.status_id === 1 ? 'success' : 'error'">
                      {{ el.status_id === 1 ? "Activo" : "Inactivo" }}
                    </v-chip>
                  </div>
                </v-row>
                <v-divider inset></v-divider>
                <div class="divider"></div>
                <v-row>
                  <div class="colum-flex">
                    <v-icon color="grey darken-2">mdi-domain</v-icon>
                    <v-subheader class="texto-titulo">Compañia</v-subheader>
                    <h3>{{ el.headquarter }}</h3>
                  </div>
                </v-row>
                <v-divider inset></v-divider>
                <div class="divider"></div>
                <v-row>
                  <div class="colum-flex">
                    <v-icon color="grey darken-2">mdi-account-key</v-icon>
                    <v-subheader class="texto-titulo">Rol</v-subheader>
                    <div class="chip-div">
                      <v-chip small v-for="(rol, index) in el.roles" :key="index" class="ma-2" color="secundary" pill>
                        {{ rol }}
                      </v-chip>
                    </div>
                  </div>
                </v-row>
                <v-divider inset></v-divider>
                <div class="divider"></div>
                <v-row>
                  <div class="colum-flex">
                    <v-icon color="grey darken-2">mdi-timeline</v-icon>
                    <v-subheader class="texto-titulo">Trayectorias</v-subheader>
                    <div class="chip-div">
                      <v-chip small v-for="(cargo, index) in el.cargos" :key="index" class="ma-2" color="secundary"
                        pill>
                        {{ cargo }}
                      </v-chip>
                    </div>
                  </div>
                </v-row>
              </v-card-text>
            </v-card>
          </v-flex>
        </v-row>
      </v-card>
    </v-col>
  </v-row>
</template>
<script>
import Perfil from '@/services/Perfil'
import axios from '@/utils/axios'
import Vue from 'vue'
export default Vue.extend({
  name: 'PerfilPage',
  data () {
    return {
      loading: false,
      datos: []
    }
  },
  async mounted () {
    this.getData()
  },
  methods: {
    Ir (item) {
      console.log('tema')
    },
    async getData () {
      try {
        const perfil = new Perfil(axios)
        const data = await perfil.listar()
        this.datos = data
        console.log(this.datos)
      } catch (error) {
        console.log(JSON.parse(error.message).error)
      }
    },
    async verDetalle (especialidadid, tipoe) {
      this.$router.push(`/multimedia/${especialidadid}/${tipoe}`)
    }
    /*  async cargarMasDatos () {
      this.page++
      if (this.page === 1) return
      if (this.page > this.totalPage) return
      try {
        this.categoriaService.setPage(this.page)
        const result = await this.categoriaService.listar()
        const { data, page } = result
        this.page = page
        this.datos = [...this.datos, ...data]
      } catch (error) {
        console.log('Error al cargar más datos:', error)
      }
    } */
  }
})
</script>
<style scoped>
.separator {
  max-width: 250px;
}

.title {
  margin-top: 30px;
  font-size: 50px;
}

.card-separator {
  margin-top: 1rem;
}

.divider {
  min-height: 15px;
}

.items-separator {
  padding: 20px;
}

.colum-flex {
  display: flex;
  justify-content: flex-start;
  align-items: center;
}

.texto-titulo {
  font-size: 15px;
}

.chip-div {
  max-width: 300px;
  max-height: 150px;
  padding: 5px;
  overflow: scroll;
}

.v-image__image {
  border-radius: 0px !important;
}
</style>
