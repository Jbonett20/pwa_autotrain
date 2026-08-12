import { AxiosInstance as ApiInstance } from 'axios'

class Biblioteca {
  API: ApiInstance
  especialidadId = ''
  tipo = ''

  constructor (api: ApiInstance) {
    this.API = api
  }

  setEspecialidadId (especialidadId: string) {
    this.especialidadId = especialidadId
  }

  setTipo (tipo: string) {
    this.tipo = tipo
  }

  async listar () {
    try {
      const { data } = await this.API.get(`app/library/${this.especialidadId}/${this.tipo}`)
      return data
    } catch (error) {
      console.log(error)
      /* throw new Error(JSON.stringify(error.response.data)) */
    }
  }
}

export default Biblioteca
