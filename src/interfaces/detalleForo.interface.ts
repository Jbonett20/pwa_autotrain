/* detalleForo.interface.ts */
export interface Mensaje {
    mensaje: string;
    usuario: string;
    fecha: string;
    id: number;
  }
export interface DetalleForo {
    nombre_foro: string;
    imagen: string;
    usuario: string;
    fecha_creacion: string;
    mensajes: Mensaje[];
  }
