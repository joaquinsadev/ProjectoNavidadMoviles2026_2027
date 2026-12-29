import { supabase } from "@/libs/supabase"
import { listarCenas } from "@/service/CenasService"
import { Cena } from "@/models/Cena"

export async function contarCenasDisponibles(): Promise<number> {
  const cenas = await listarCenas()
  return cenas.length
}

export async function obtenerCenaProxima(): Promise<Cena | null> {
  const { data, error } = await supabase
    .from('cenas')
    .select('*')
    .gte('fecha', new Date().toISOString())
    .order('fecha', { ascending: true })
    .limit(1)
    .maybeSingle()

  if (error) {
    console.log(error)
    throw error
  }

  return data
}

export async function contarPlatosPorRepartir(): Promise<number> {
  const { count, error } = await supabase
    .from('platos')
    .select('id', { count: 'exact', head: true })
    .is('asignado_invitado_id', null)

  if (error) {
    console.log(error)
    throw error
  }

  return count ?? 0
}