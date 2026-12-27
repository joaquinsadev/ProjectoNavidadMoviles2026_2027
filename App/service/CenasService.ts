import { supabase } from "@/libs/supabase"
import { Cena } from "@/models/Cena"

export async function crearCena(usuarioId: string, titulo: string, fecha: string, ubicacion: string | null): Promise<Cena> {
  const { data, error } = await supabase
    .from('cenas')
    .insert({
      titulo,
      host_id: usuarioId,
      fecha,
      ubicacion,
    })
    .select()
    .single()

  if (error) {
    console.log(error)
    throw error
  }

  return data
}

export async function actualizarCena(id: string, usuarioId: string, titulo: string, fecha: string, ubicacion: string | null): Promise<Cena> {
  const { data, error } = await supabase
    .from('cenas')
    .update({
      titulo,
      fecha,
      ubicacion,
    })
    .eq('id', id)
    .eq('host_id', usuarioId)
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function eliminarCena(id: string, usuarioId: string): Promise<Cena> {
  const { data, error } = await supabase
    .from('cenas')
    .delete()
    .eq('id', id)
    .eq('host_id', usuarioId)
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function listarCenas(usuarioId: string): Promise<Cena[]> {
  const { data, error } = await supabase
    .from('cenas')
    .select('*')
    .eq('host_id', usuarioId)
    .order('fecha', { ascending: true })

  if (error) {
    console.log(error)
    throw error
  }

  return data ?? []
}