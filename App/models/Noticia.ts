export type TipoPrioridad = 'alta' | 'media' | 'baja'

export interface Noticia {
  id: string
  prioridad: TipoPrioridad
  clave: string
  params: Record<string, string | number>
}