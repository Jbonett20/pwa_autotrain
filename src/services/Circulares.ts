import { AxiosInstance as ApiInstance } from 'axios'

class CircularService {
  API:ApiInstance
  constructor (api: ApiInstance) {
    this.API = api
  }

  async Listar () {
    try {
      const { data } = await this.API.get('/api/circulares/listar')
      return data
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data))
    }
  }

  async visitas (id: number, userId: number) {
    try {
      const { data } = await this.API.put(`/api/circulares/visita/${id}`, {
        user_id: userId
      })
      return data
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data))
    }
  }

  async ObtenerPorId (id: number) {
    try {
      const { data } = await this.API.get(`/api/circulares/${id}`)
      return data
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data))
    }
  }
}
export default CircularService
