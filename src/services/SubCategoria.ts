/* eslint-disable no-use-before-define */
import { AxiosInstance as ApiInstance } from 'axios'
import { SubCategoria } from '@/interfaces/subcategoria.interface'
class SubCategoriaService {
  API: ApiInstance
  categoriaId = ''
  constructor (api: ApiInstance) {
    this.API = api
  }

  setCategoriaId (categoriaId: string) {
    this.categoriaId = categoriaId
  }

  async listar (): Promise<SubCategoria[]> {
    try {
      const { data: { data: datos } } = await this.API.get(`subcategoria/categoria/${this.categoriaId}`)
      return datos
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data))
    }
  }
}

export default SubCategoriaService
