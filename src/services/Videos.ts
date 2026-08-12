import { AxiosInstance as ApiInstance } from 'axios'
/* eslint-disable */
class Videos {
  API: ApiInstance
  scheduleId= 0

  constructor (api: ApiInstance) {
    this.API = api
  }
  setScheduleId (scheduleId: number) {
    this.scheduleId = scheduleId
  }

  async listar () {
    try {
      const { data: { data } } = await this.API.get('api/videoVct/listar')
      return data
    } catch (error) {
      console.log(error)
      /* throw new Error(JSON.stringify(error.response.data)) */
    }
  }

  async putAsistencia () {
    try {
      await this.API.post(`api/asistenciaVideoVct/${this.scheduleId}`)
      return 'ok'
    } catch (error) {
      console.log(error)
      /* throw new Error(JSON.stringify(error.response.data)) */
    }
  }
}

export default Videos
