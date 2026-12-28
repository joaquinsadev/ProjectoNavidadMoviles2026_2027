import { supabase } from "@/libs/supabase"
import { Invitado } from "@/models/Invitado"
import { Usuario } from "@/models/Usuario"

export async function listarUsuarios(usuarioId: string): Promise<Usuario[]> {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, nombre')
    .neq('id', usuarioId)

  if (error) {
    console.log(error)
    throw error
  }

  return data ?? []
}

export async function listarInvitados(cenaId: string): Promise<Invitado[]> {
  const { data, error } = await supabase
    .from('invitados')
    .select()
    .eq('cena_id', cenaId)
    .order('joined_at', { ascending: true })

  if (error) {
    console.log(error)
    throw error
  }

  return data ?? []
}

export async function obtenerUsuario(usuarioId: string): Promise<Usuario | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, nombre')
    .eq('id', usuarioId)
    .maybeSingle()

  if (error) {
    console.log(error)
    throw error
  }

  return data
}

export async function invitar(cenaId: string, usuarioId: string): Promise<Invitado> {
  const { data, error } = await supabase
    .from('invitados')
    .insert({
      cena_id: cenaId,
      usuario_id: usuarioId,
    })
    .select()
    .single()

  if (error) {
    console.log(error)
    throw error
  }

  return data
}

export async function eliminarInvitado(id: string): Promise<void> {
  const { error } = await supabase
    .from('invitados')
    .delete()
    .eq('id', id)

  if (error) {
    throw error
  }
}