<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <v-app class="custom-background">
    <v-main>
      <v-container fluid fill-height>
        <v-row justify="end" align="center" class="login-row">
          <v-col cols="12" sm="8" md="4" class="responsive-margin">
            <v-card class="login-card">
              <div class="logo-container">
                <img
                  src="../../assets/PMW-401.png"
                  alt="Logo"
                  class="logo-image"
                />
              </div>
              <v-card-text>
                <v-form @submit.prevent="ingreso">
                  <div class="field-group">
                    <label class="field-label" for="login-email">Usuario</label>
                    <v-text-field
                      class="custom-label-color login-input"
                      id="login-email"
                      name="email"
                      type="input"
                      prepend-inner-icon="mdi-account"
                      autocomplete="off"
                      v-model="email"
                      :disabled="bloqueado"
                      filled
                      rounded
                      hide-details
                    ></v-text-field>
                  </div>
                  <div class="field-group">
                    <label class="field-label" for="login-password">Contraseña</label>
                    <v-text-field
                      class="custom-label-color login-input"
                      id="login-password"
                      name="password"
                      v-model="password"
                      :type="showPassword ? 'text' : 'password'"
                      :append-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
                      @click:append="showPassword = !showPassword"
                      prepend-inner-icon="mdi-lock"
                      autocomplete="off"
                      :disabled="bloqueado"
                      filled
                      rounded
                      hide-details
                    ></v-text-field>
                  </div>
                  <div class="field-group" v-if="mostrarOtp">
                    <label class="field-label" for="login-otp">Código OTP</label>
                    <v-text-field
                      class="custom-label-color login-input"
                      id="login-otp"
                      name="otp"
                      v-model="otp"
                      type="number"
                      prepend-inner-icon="mdi-shield-key"
                      autocomplete="one-time-code"
                      placeholder="000000"
                      filled
                      rounded
                      hide-details
                    ></v-text-field>
                  </div>
                  <div class="mt-4">
                    <v-btn type="submit" block
                      class="login-btn"
                      :loading="cargando"
                      :disabled="cargando"
                      data-blendy-from="login-alert"
                    >{{ mostrarOtp ? 'Validar OTP' : 'Ingresar' }}</v-btn>
                  </div>
                  <div v-if="mensaje" data-blendy-to="login-alert" class="blendy-wrap">
                    <div class="alert-blendy">
                      <button class="alert-blendy-close" @click="cerrarAlerta">&times;</button>
                      <div class="alert-blendy-body">
                        <v-icon class="alert-blendy-icon" :color="tipoMensaje === 'error' ? 'red' : tipoMensaje === 'success' ? 'green' : 'blue'" large>
                          {{ tipoMensaje === 'error' ? 'mdi-alert-circle' : tipoMensaje === 'success' ? 'mdi-check-circle' : 'mdi-information' }}
                        </v-icon>
                        <p class="alert-blendy-text">{{ mensaje }}</p>
                      </div>
                    </div>
                  </div>
                </v-form>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import { createBlendy } from 'blendy'
import LoginService from '@/services/Login'
import { mapMutations, mapActions } from 'vuex'
import axios from '@/utils/axios'

const blendy = createBlendy()
export default {
  data () {
    return {
      email: '',
      password: '',
      otp: '',
      mostrarOtp: false,
      bloqueado: false,
      showPassword: false,
      isReadOnly: false,
      mensaje: '',
      tipoMensaje: 'info',
      cargando: false
    }
  },
  mounted () {
    this.getToken()
    this.$nextTick(() => blendy.update())
  },
  methods: {
    ...mapMutations('usuario', ['login']),
    ...mapActions('calendario', ['datosCalendario']),
    ...mapActions('usuario', ['getPerfil']),
    mostrarAlerta (texto, tipo) {
      this.mensaje = texto
      this.tipoMensaje = tipo
      this.$nextTick(() => blendy.toggle('login-alert'))
    },
    cerrarAlerta () {
      blendy.untoggle('login-alert', () => { this.mensaje = '' })
    },
    async ingreso () {
      this.cargando = true
      this.mensaje = ''
      try {
        if (this.mostrarOtp) {
          return await this.validarOtp()
        }

        const loginService = new LoginService(axios)
        loginService.setCorreoElectronico(this.email.trim())
        loginService.setContrasena(this.password.trim())
        const response = await loginService.login()

        if (response.requireEmailValidation) {
          this.mostrarAlerta(response.message || 'Se ha enviado un correo de validación. Por favor revisa tu bandeja de entrada.', 'info')
          return
        }

        if (response.requireOtp) {
          this.mostrarOtp = true
          this.bloqueado = true
          this.mostrarAlerta(response.message || 'Se ha enviado un código de verificación a tu correo.', 'success')
          return
        }

        if (response.token) {
          response.login = true
          localStorage.setItem('token', response.token)
          await this.getPerfil()
          await this.datosCalendario()
          this.$router.push('/')
          return
        }

        throw new Error(JSON.stringify({ message: 'Respuesta inesperada del servidor' }))
      } catch (error) {
        this.mostrarAlerta((JSON.parse(error.message).message) || 'Usuario o contraseña incorrecta', 'error')
      } finally {
        this.cargando = false
      }
    },
    async validarOtp () {
      try {
        const loginService = new LoginService(axios)
        loginService.setCorreoElectronico(this.email.trim())
        loginService.setContrasena(this.password.trim())
        loginService.setOtp(this.otp.trim())

        const response = await loginService.validarOtp()

        if (response.token) {
          localStorage.setItem('token', response.token)
          await this.getPerfil()
          await this.datosCalendario()
          this.$router.push('/')
        }
      } catch (error) {
        this.mostrarAlerta((JSON.parse(error.message).message) || 'OTP inválido o vencido', 'error')
      }
    },
    enableEditing () {
      this.isReadOnly = false
    },
    disableEditing () {
      this.isReadOnly = true
    },
    async getToken () {
      try {
        const token = this.$route.query.token
        if (!token) return

        const loginService = new LoginService(axios)
        const response = await loginService.validarToken(token)

        if (response.success) {
          this.mostrarAlerta(response.message || 'Correo validado exitosamente. Ahora puedes iniciar sesión.', 'success')
          this.$router.replace({ path: '/login', query: {} })
          return
        }

        throw new Error(JSON.stringify({ message: response.message || 'Error al validar el correo.' }))
      } catch (error) {
        this.mostrarAlerta((JSON.parse(error.message).message) || 'Error al validar el correo', 'error')
      }
    }
  }
}
</script>

<style scoped>
.custom-background {
  background: url("@/assets/intro-36.jpg") no-repeat center center fixed;
  background-size: cover;
}
.login-container {
  background-image: url("../../assets/intro-36.png");
  background-size: cover;
  background-position: center;
  height: 100vh;
}

.login-row {
  height: 100%;
}
.v-sheet.v-card:not(.v-sheet--outlined) {
  box-shadow: unset !important;
}
.login-card {
  background-color: transparent;
  padding: 24px;
}
.logo-image {
  max-width: 100%;
  height: auto;
}
.text-field {
  border-radius: 8px; /* Borde redondeado */
  border: 1px solid rgb(16, 15, 15); /* Borde sólido con color gris */
  padding: 8px; /* Espacio interno */
  color: rgb(255 255 255)
}
.theme--light.v-icon {
  color: rgb(255 255 255);
}

.custom-label-color >>> .v-label,
.custom-label-color >>> input,
.custom-label-color >>> .v-icon {
  color: #ffffff !important; /* Cambia "red" al color deseado */
}

.custom-label-color >>> input {
  padding: 8px 10px;
}

.custom-label-color >>> input:-webkit-autofill {
  background-color: transparent !important; /* Cambia transparent por el color de fondo deseado */
}
.custom-label-color .v-text-field__slot input:-webkit-autofill {
  background-color: transparent !important; /* Cambia transparent por el color de fondo deseado */
}

.custom-label-color >>> input {
  appearance: none;
  background-color: transparent;
}

.v-application .primary--text {
  color: #b7862d !important;
  caret-color: #b7862d !important;
}

.custom-label-color >>> .v-input__slot:before {
  border-color: rgba(255, 255, 255, 0.42) !important;
}

/* --- Nuevos estilos para inputs rediseñados --- */
.field-group {
  margin-bottom: 16px;
}

.field-label {
  display: block;
  color: #ffffff;
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 6px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  opacity: 0.9;
}

.login-input.custom-label-color >>> .v-input__slot {
  background: rgba(255, 255, 255, 0.1) !important;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px !important;
  min-height: 52px !important;
  padding: 0 4px;
}

.login-input.custom-label-color >>> .v-input__slot:hover {
  background: rgba(255, 255, 255, 0.15) !important;
  border-color: rgba(255, 255, 255, 0.35);
}

.login-input.custom-label-color.v-input--is-focused >>> .v-input__slot {
  background: rgba(255, 255, 255, 0.12) !important;
  border-color: #b7862d !important;
  box-shadow: 0 0 0 2px rgba(183, 134, 45, 0.2);
}

.login-input.custom-label-color >>> input {
  color: #ffffff !important;
  font-size: 16px;
  padding: 8px 0 !important;
  caret-color: #b7862d;
}

/* Arreglar fondo blanco del autofill y placeholder */
.login-input.custom-label-color >>> input:-webkit-autofill,
.login-input.custom-label-color >>> input:-webkit-autofill:hover,
.login-input.custom-label-color >>> input:-webkit-autofill:focus,
.login-input.custom-label-color >>> input:-webkit-autofill:active {
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: #ffffff !important;
  background-color: transparent !important;
  box-shadow: none !important;
}

.login-input.custom-label-color >>> input::placeholder {
  color: rgba(255, 255, 255, 0.6) !important;
}

.login-input.custom-label-color >>> .v-text-field__slot input::placeholder {
  color: rgba(255, 255, 255, 0.6) !important;
}

.login-input.custom-label-color >>> .v-icon {
  color: rgba(255, 255, 255, 0.7) !important;
  font-size: 20px;
}

.login-input.custom-label-color.v-input--is-focused >>> .v-icon {
  color: #b7862d !important;
}

.login-input.custom-label-color >>> .v-input__slot:before,
.login-input.custom-label-color >>> .v-input__slot:after {
  display: none !important;
}

/* Quitar número spinner para OTP */
input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
input[type=number] {
  -moz-appearance: textfield;
}

.login-btn {
  background: rgb(138, 11, 6) !important;
  color: #ffffff !important;
  border-radius: 12px !important;
  min-height: 52px !important;
  font-size: 16px !important;
  font-weight: 600 !important;
  text-transform: none !important;
  letter-spacing: 1px;
  box-shadow: 0 4px 12px rgba(138, 11, 6, 0.3) !important;
}

.login-btn:hover {
  background: rgb(160, 20, 10) !important;
  background-color: rgb(138, 11, 6) !important;

}

.login-btn.v-btn--loading,
.login-btn.v-btn--disabled,
.login-btn.theme--light.v-btn.v-btn--disabled.v-btn--has-bg {
  background-color: rgb(138, 11, 6) !important;
  color: #ffffff !important;
  opacity: 0.85;
}

.login-btn.v-btn--loading .v-btn__content {
  opacity: 1 !important;
  visibility: visible !important;
}

.login-btn.v-btn--loading .v-progress-linear {
  top: auto !important;
  bottom: 0 !important;
  height: 3px !important;
  background: rgba(255,255,255,0.3) !important;
}

.login-btn.v-btn--loading .v-progress-linear__bar {
  background: #ffffff !important;
}

.blendy-wrap {
  margin-top: 12px;
}

.alert-blendy {
  position: relative;
  background: rgba(30, 30, 30, 0.95);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  overflow: hidden;
  backdrop-filter: blur(10px);
}

.alert-blendy-close {
  position: absolute;
  top: 8px;
  right: 10px;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: rgba(255, 255, 255, 0.7);
  font-size: 18px;
  cursor: pointer;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  padding: 0;
  z-index: 1;
}

.alert-blendy-close:hover {
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
}

.alert-blendy-body {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
}

.alert-blendy-icon {
  flex-shrink: 0;
}

.alert-blendy-text {
  color: rgba(255, 255, 255, 0.85);
  font-size: 14px;
  line-height: 1.5;
  margin: 0;
}

.responsive-margin {
  margin-right: 80px;
}

@media (max-width: 768px) {
  .responsive-margin {
    margin-right: 0;
  }
}
</style>
