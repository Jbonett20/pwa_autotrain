import { AxiosInstance as ApiInstance } from 'axios'

class Banner {
  API: ApiInstance
  constructor (api: ApiInstance) {
    this.API = api
  }

  async listar () {
    try {
      const { data } = await this.API.get('api/banner/listar')
      return data
    } catch (error) {
      console.log(error)
      /* throw new Error(JSON.stringify(error.response.data)) */
    }
  }
}

export default Banner
