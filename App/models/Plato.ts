export type TipoPlato = 'entrante' | 'principal' | 'postre'

export interface Plato {
  id: string
  cena_id: string
  nombre: string
  tipo: TipoPlato
  asignado_invitado_id: string | null
  cantidad: number
}