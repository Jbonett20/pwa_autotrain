/* Foro.ts */
import { AxiosInstance as ApiInstance } from 'axios'
class ForoService {
  API: ApiInstance
  page = 1

  constructor (api: ApiInstance) {
    this.API = api
  }

  async Listar () {
    try {
      const { data } = await this.API.get('/api/foro/listar')
      return data
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data))
    }
  }

  async ObtenerDetalles (id: number) {
    try {
      const { data } = await this.API.get(`/api/foro/chat/${id}`)
      return data
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data))
    }
  }

  async EnviarMensaje (id: number, contenido: string) {
    try {
      const { data } = await this.API.post(`/api/foro/enviarmensaje/${id}`, { mensaje: contenido })
      return data
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data))
    }
  }

  async ObtenerComentarios (id: number) {
    try {
      const { data } = await this.API.get(`/api/foro/comentarAll/${id}`)
      return data
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data))
    }
  }

  async comentar (id: number, contenido: string) {
    try {
      const { data } = await this.API.post(`/api/foro/comentar/${id}`, {
        comentario: contenido
      })
      return data
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data))
    }
  }
}

export default ForoService
