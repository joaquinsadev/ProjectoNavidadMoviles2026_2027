export type TipoPrioridad = 'alta' | 'media' | 'baja'

export interface Noticia {
  id: string
  descripcion: string
  prioridad: TipoPrioridad
}