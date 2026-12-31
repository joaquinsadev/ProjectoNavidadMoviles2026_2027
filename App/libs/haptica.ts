import * as Haptics from 'expo-haptics'

export type NivelImpacto = 'ligero' | 'medio' | 'pesado' | 'suave' | 'rigido'

export type TipoNotificacion = 'exito' | 'advertencia' | 'error'

const ESTILOS_IMPACTO: Record<NivelImpacto, Haptics.ImpactFeedbackStyle> = {
  ligero: Haptics.ImpactFeedbackStyle.Light,
  medio: Haptics.ImpactFeedbackStyle.Medium,
  pesado: Haptics.ImpactFeedbackStyle.Heavy,
  suave: Haptics.ImpactFeedbackStyle.Soft,
  rigido: Haptics.ImpactFeedbackStyle.Rigid,
}

const TIPOS_NOTIFICACION: Record<TipoNotificacion, Haptics.NotificationFeedbackType> = {
  exito: Haptics.NotificationFeedbackType.Success,
  advertencia: Haptics.NotificationFeedbackType.Warning,
  error: Haptics.NotificationFeedbackType.Error,
}

export function impacto(nivel: NivelImpacto = 'ligero'): Promise<void> {
  return Haptics.impactAsync(ESTILOS_IMPACTO[nivel])
}

export function seleccion(): Promise<void> {
  return Haptics.selectionAsync()
}

export function notificar(tipo: TipoNotificacion = 'exito'): Promise<void> {
  return Haptics.notificationAsync(TIPOS_NOTIFICACION[tipo])
}
