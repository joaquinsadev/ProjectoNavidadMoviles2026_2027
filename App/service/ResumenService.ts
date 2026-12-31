import { supabase } from "@/libs/supabase"
import { listarCenas } from "@/service/CenasService"
import { Cena } from "@/models/Cena"

export async function contarCenasDisponibles(): Promise<number> {
  const cenas = await listarCenas()
  return cenas.length
}

export async function obtenerCenaProxima(): Promise<Cena | null> {
  const cenas = await listarCenas()
  const ahora = Date.now()

  const proximaFutura = cenas.find((cena) => new Date(cena.fecha).getTime() >= ahora)
  if (proximaFutura) {
    return proximaFutura
  }

  const pasadas = cenas.filter((cena) => new Date(cena.fecha).getTime() < ahora)
  return pasadas.length > 0 ? pasadas[pasadas.length - 1] : null
}

export async function contarPlatosPorRepartir(): Promise<number> {
  const { data: asignados, error: errorAsignaciones } = await supabase
    .from('asignaciones')
    .select('plato_id')

  if (errorAsignaciones) {
    console.log(errorAsignaciones)
    throw errorAsignaciones
  }

  const idsConAsignacion = [...new Set((asignados ?? []).map((fila) => fila.plato_id))]

  let consulta = supabase
    .from('platos')
    .select('id', { count: 'exact', head: true })

  if (idsConAsignacion.length > 0) {
    consulta = consulta.not('id', 'in', `(${idsConAsignacion.map((id) => `"${id}"`).join(',')})`)
  }

  const { count, error } = await consulta

  if (error) {
    console.log(error)
    throw error
  }

  return count ?? 0
}