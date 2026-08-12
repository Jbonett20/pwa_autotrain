export interface SubCategoria {
  subcategoria_id: number;
  nombre: string;
  imagen_url: string;
  estado: number;
  estado_texto: string;
  fecha_creacion: string;
  usuario: {
    usuario_id: number;
    nombre_completo: string;
    correo_electronico: string;
    identificacion: string;
    estado: number;
    estado_texto: string;
  };
  categoria: {
    categoria_id: number;
    nombre: string;
    imagen_url: string;
    subconjunto: boolean;
    estado: number;
    estado_texto: string;
    fecha_creacion: string;
  };
}
