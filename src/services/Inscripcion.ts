import { AxiosInstance as ApiInstance } from 'axios'

class Inscripcion {
  API: ApiInstance
  constructor (api: ApiInstance) {
    this.API = api
  }

  async inscripcion (moduloId: number, cursoId: number, scheduleId: number) {
    try {
      const endpoint = `/api/inscription/${moduloId}/${cursoId}/${scheduleId}`
      const { data } = await this.API.post(endpoint)
      return data
    } catch (error) {
      console.log(error)
      /* throw new Error(JSON.stringify(error.response.data)) */
    }
  }
}

export default Inscripcion
