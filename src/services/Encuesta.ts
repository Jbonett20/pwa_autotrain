/* Foro.ts */
import { AxiosInstance as ApiInstance } from 'axios'
class EncuestaService {
  API: ApiInstance
  page = 1

  constructor (api: ApiInstance) {
    this.API = api
  }

  async Listar () {
    try {
      const { data } = await this.API.get('/api/encuesta/listar')
      return data
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data))
    }
  }
}

export default EncuestaService
