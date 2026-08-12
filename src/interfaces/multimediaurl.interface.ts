export interface MultimediaUrl {
  tipo_multimedia_id: number;
  categoria_id: number;
  subcategoria_id?: any;
  url: string;
  tipomultimedia: {
    tipo_multimedia_id: number;
    nombre: string;
  };
}
