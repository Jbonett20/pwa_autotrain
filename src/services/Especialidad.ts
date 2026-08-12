import { AxiosInstance as ApiInstance } from 'axios'

class Especialidad {
  API: ApiInstance

  constructor (api: ApiInstance) {
    this.API = api
  }

  async listar () {
    try {
      const { data } = await this.API.get('api/specialities')
      console.log(data, 'datos especilaidad')
      return data
    } catch (error) {
      console.log(error)
      /* throw new Error(JSON.stringify(error.response.data)) */
    }
  }
}

export default Especialidad
