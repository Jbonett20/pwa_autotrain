/* eslint-disable no-useless-catch */
import { AxiosInstance as ApiInstance } from 'axios'
import { LoginData } from '@/interfaces/login.interface'
class LoginService {
  API: ApiInstance
  correoElectronico = ''
  contrasena = ''
  otp = ''

  constructor (api: ApiInstance) {
    this.API = api
  }

  setOtp (otp: string) {
    this.otp = otp
  }

  setCorreoElectronico (correo: string) {
    this.correoElectronico = correo
  }

  setContrasena (contrasena: string) {
    this.contrasena = contrasena
  }

  async login () {
    try {
      const loginData: LoginData = {
        usuario: this.correoElectronico,
        contrasena: this.contrasena
      }
      console.log(loginData)
      const response = await this.API.post('/api/login', loginData)
      console.log(response.data, 'response')
      return response.data
    } catch (error: any) {
      if (error.response && error.response.data) {
        throw new Error(JSON.stringify(error.response.data))
      } else {
        throw error
      }
    }
  }

  async validarOtp () {
    try {
      const loginData = {
        usuario: this.correoElectronico,
        contrasena: this.contrasena,
        otp: Number(this.otp)
      }

      const response = await this.API.post('/api/validarOtp', loginData)
      return response.data
    } catch (error: any) {
      if (error.response?.data) {
        throw new Error(JSON.stringify(error.response.data))
      }
      throw error
    }
  }

  async validarToken (token: string) {
    try {
      const response = await this.API.get('/api/validarToken', {
        params: { token }
      })
      return response.data
    } catch (error: any) {
      if (error.response?.data) {
        throw new Error(JSON.stringify(error.response.data))
      }
      throw error
    }
  }

  async refreshToken (refreshToken: string) {
    try {
      const response = await this.API.post('/refresh-token', { refresh_token: refreshToken })
      const newToken = response.data.token
      this.API.defaults.headers.common.Authorization = `Bearer ${newToken}`
      localStorage.setItem('token', newToken)
      return newToken
    } catch (error) {
      throw new Error('Error al renovar el token')
    }
  }
}

export default LoginService
