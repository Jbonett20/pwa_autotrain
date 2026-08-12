/* eslint-disable no-use-before-define */
import { AxiosInstance as ApiInstance } from 'axios'
import { MultimediaUrl } from '@/interfaces/multimediaurl.interface'
class MultimediaUlrService {
  API: ApiInstance
  categoriaId = ''
  subcategoriaId = ''
  tipomultimediaId = ''
  constructor (api: ApiInstance) {
    this.API = api
  }

  setCategoriaId (categoriaId: string) {
    this.categoriaId = categoriaId
  }

  setSubcategoriaId (subcategoriaId: string) {
    this.subcategoriaId = subcategoriaId || ''
  }

  setTipomultimediaId (tipomultimediaId: string) {
    this.tipomultimediaId = tipomultimediaId
  }

  async listar (): Promise<MultimediaUrl[]> {
    try {
      console.log('desde servicio', {
        categoria_id: this.categoriaId,
        subcategoria_id: this.subcategoriaId
      })
      const { data } = await this.API.get('/multimedia/urls', { params: { categoria_id: this.categoriaId, subcategoria_id: this.subcategoriaId, tipomultimedia_Id: this.tipomultimediaId } })
      return data
    } catch (error: any) {
      throw new Error(JSON.stringify(error.response.data))
    }
  }
}

export default MultimediaUlrService
