/* eslint-disable no-use-before-define */
import { AxiosInstance as ApiInstance } from 'axios'
class CategoriaService {
  API: ApiInstance
  page = 1

  constructor (api: ApiInstance) {
    this.API = api
  }

  setPage (pagina: any) {
    this.page = pagina
  }

  async listar () {
    try {
      const { data } = await this.API.get('/api/usuario/perfil')
      console.log(data)
      /*   return data  */
      /* const response = await fetch('https://gmicaintelligence.com/backend_php_pwa_gmica/api/usuario/perfil', {
        method: 'GET',
        headers: { Authorization: 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL2dtaWNhaW50ZWxsaWdlbmNlLmNvbS8iLCJzdWIiOnsidXN1YXJpb2lkIjoxfSwiaWF0IjoxNzAyNjU2NzgwfQ.aFqiNcDle911SLgrbCH4iHth4mOR5yS6rEGQOWADdAE' },
        redirect: 'follow'
      }) */
      // console.log(await response.json())
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data))
    }
  }
}

export default CategoriaService
