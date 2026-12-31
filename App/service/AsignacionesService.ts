import { supabase } from "@/libs/supabase"
import { Asignacion } from "@/models/Asignacion"

export async function listarAsignaciones(platoId: string): Promise<Asignacion[]> {
  const { data, error } = await supabase
    .from('asignaciones')
    .select('*')
    .eq('plato_id', platoId)
    .order('created_at', { ascending: true })

  if (error) {
    console.log(error)
    throw error
  }

  return data ?? []
}

export async function asignarPlato(platoId: string, invitadoId: string, cantidad: number): Promise<Asignacion> {
  const { data, error } = await supabase
    .from('asignaciones')
    .insert({
      plato_id: platoId,
      invitado_id: invitadoId,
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

export async function liberarAsignacion(asignacionId: string): Promise<void> {
  const { error } = await supabase
    .from('asignaciones')
    .delete()
    .eq('id', asignacionId)

  if (error) {
    console.log(error)
    throw error
  }
}