/* eslint-disable no-use-before-define */
import { AxiosInstance as ApiInstance } from 'axios'
import { TipoMultimedia } from '@/interfaces/tiposmultimedias.interface'
class TipoMultimediaService {
  API: ApiInstance
  categoriaId = ''
  subcategoriaId = ''
  constructor (api: ApiInstance) {
    this.API = api
  }

  setCategoriaId (categoriaId: string) {
    this.categoriaId = categoriaId
  }

  setSubcategoriaId (subcategoriaId: string) {
    this.subcategoriaId = subcategoriaId
  }

  async listar (): Promise<TipoMultimedia[]> {
    try {
      console.log('desde servicio', {
        categoria_id: this.categoriaId,
        subcategoria_id: this.subcategoriaId
      })
      const { data } = await this.API.get('/multimedia/sub_categoria', { params: { categoria_id: this.categoriaId, subcategoria_id: this.subcategoriaId } })
      return data
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data))
    }
  }
}

export default TipoMultimediaService
