import { supabase } from "@/libs/supabase"
import { Plato, TipoPlato } from "@/models/Plato"

export async function crearPlato(cenaId: string, nombre: string, tipo: TipoPlato, cantidad: number = 1): Promise<Plato> {
  const { data, error } = await supabase
    .from('platos')
    .insert({
      cena_id: cenaId,
      nombre,
      tipo,
      cantidad,
    })
    .select()
    .single()

  if (error) {
    console.log(error)
    throw error
  }

  return data
}

export async function listarPlatos(cenaId: string): Promise<Plato[]> {
  const { data, error } = await supabase
    .from('platos')
    .select('*')
    .eq('cena_id', cenaId)
    .order('nombre', { ascending: true })

  if (error) {
    console.log(error)
    throw error
  }

  return data ?? []
}

export async function actualizarPlato(id: string, nombre: string, tipo: TipoPlato, cantidad: number): Promise<Plato> {
  const { data, error } = await supabase
    .from('platos')
    .update({
      nombre,
      tipo,
      cantidad,
    })
    .eq('id', id)
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function eliminarPlato(id: string): Promise<void> {
  const { error } = await supabase
    .from('platos')
    .delete()
    .eq('id', id)

  if (error) {
    throw error
  }
}

export async function asignarPlato(platoId: string, invitadoId: string): Promise<Plato> {
  const { data, error } = await supabase
    .from('platos')
    .update({
      asignado_invitado_id: invitadoId,
    })
    .eq('id', platoId)
    .select()
    .single()

  if (error) {
    console.log(error)
    throw error
  }

  return data
}

export async function liberarPlato(platoId: string): Promise<void> {
  const { error } = await supabase
    .from('platos')
    .update({
      asignado_invitado_id: null,
    })
    .eq('id', platoId)

  if (error) {
    throw error
  }
}