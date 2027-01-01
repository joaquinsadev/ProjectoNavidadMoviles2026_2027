import { supabase } from "@/libs/supabase"
import { Cena } from "@/models/Cena"

export async function crearCena(usuarioId: string, titulo: string, fecha: string, ubicacion: string | null, icono: string | null): Promise<Cena> {
  const { data, error } = await supabase
    .from('cenas')
    .insert({
      titulo,
      host_id: usuarioId,
      fecha,
      ubicacion,
      icono,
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

export async function listarCenas(): Promise<Cena[]> {
  const { data, error } = await supabase
    .from('cenas')
    .select('*')
    .order('fecha', { ascending: true })

  if (error) {
    console.log(error)
    throw error
  }

  return data ?? []
}