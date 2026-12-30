import { View, StyleSheet } from 'react-native'
import { Text, useTheme } from 'react-native-paper'
import { useFocusEffect } from 'expo-router'
import { useCallback, useState } from 'react'
import { Noticia, TipoPrioridad } from '@/models/Noticia'
import { noticiasCenasProximas, noticiasCenasSinInvitados, noticiasCenasSinPlatos } from '@/service/NoticiasService'
import { useTranslation } from 'react-i18next'

const ORDEN_PRIORIDAD: Record<TipoPrioridad, number> = { alta: 0, media: 1, baja: 2 }

const CLAVE_PRIORIDAD: Record<TipoPrioridad, string> = { alta: 'noticias.prioridadAlta', media: 'noticias.prioridadMedia', baja: 'noticias.prioridadBaja' }

export default function ListaNoticias() {
  const theme = useTheme()
  const [t] = useTranslation("global")
  const [noticias, setNoticias] = useState<Noticia[]>([])

  async function cargarNoticias() {
    try {
      const [proximas, sinInvitados, sinPlatos] = await Promise.all([
        noticiasCenasProximas(),
        noticiasCenasSinInvitados(),
        noticiasCenasSinPlatos(),
      ])
      const todas = [...proximas, ...sinInvitados, ...sinPlatos]
      todas.sort((a, b) => ORDEN_PRIORIDAD[a.prioridad] - ORDEN_PRIORIDAD[b.prioridad])
      setNoticias(todas)
    } catch (error) {
      console.log(`error al cargar las noticias: ${error}`)
    }
  }

  useFocusEffect(
    useCallback(() => {
      cargarNoticias()
    }, [])
  )

  const colorPrioridad: Record<TipoPrioridad, string> = {
    alta: theme.colors.error,
    media: theme.colors.tertiary,
    baja: theme.colors.primary,
  }

  if (noticias.length === 0) {
    return (
      <Text style={[styles.vacia, { color: theme.colors.onSecondaryContainer }]}>
        {t("noticias.vacio")}
      </Text>
    )
  }

  return (
    <View style={styles.lista}>
      {noticias.map((noticia) => (
        <View key={noticia.id} style={[styles.carta, { backgroundColor: theme.colors.surface }]}>
          <Text style={[styles.prioridad, { color: colorPrioridad[noticia.prioridad] }]}>
            {t(CLAVE_PRIORIDAD[noticia.prioridad])}
          </Text>
          <Text style={[styles.descripcion, { color: theme.colors.onSurface }]}>{t(noticia.clave, noticia.params)}</Text>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  lista: {
    gap: 8,
  },
  carta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 12,
    padding: 12,
  },
  prioridad: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  descripcion: {
    flex: 1,
    fontSize: 14,
  },
  vacia: {
    fontSize: 14,
  },
})