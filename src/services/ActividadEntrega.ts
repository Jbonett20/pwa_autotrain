import { AxiosInstance as ApiInstance } from 'axios'

class ActividadEntregaService {
  API: ApiInstance

  constructor (api: ApiInstance) {
    this.API = api
  }

  async subirArchivo (activityScheduleId: number, archivo: File, comentarios?: string, onProgress?: (progress: number) => void) {
    try {
      const formData = new FormData()
      formData.append('archivo', archivo)
      if (comentarios) formData.append('comentarios', comentarios)

      const response = await this.API.post(`/api/actividad-entrega/subir/${activityScheduleId}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent: any) => {
          if (onProgress && progressEvent.total) {
            const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total)
            onProgress(percent)
          }
        }
      })
      return response.data
    } catch (error: any) {
      const msg = error.response?.data?.error || 'Error al subir archivo'
      throw new Error(msg)
    }
  }

  async obtenerArchivo (activityScheduleId: number) {
    try {
      const response = await this.API.get(`/api/actividad-entrega/archivo/${activityScheduleId}`)
      return response.data
    } catch (error: any) {
      const msg = error.response?.data?.error || 'Error al obtener información del archivo'
      throw new Error(msg)
    }
  }

  async eliminarArchivo (activityScheduleId: number) {
    try {
      const response = await this.API.delete(`/api/actividad-entrega/eliminar/${activityScheduleId}`)
      return response.data
    } catch (error: any) {
      const msg = error.response?.data?.error || 'Error al eliminar archivo'
      throw new Error(msg)
    }
  }
}

export default ActividadEntregaService
