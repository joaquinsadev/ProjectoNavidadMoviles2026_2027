import { View, StyleSheet } from 'react-native'
import { Button, Text, useTheme } from 'react-native-paper'
import { useRouter, useFocusEffect } from 'expo-router'
import type { Href } from 'expo-router'
import { useCallback, useState } from 'react'
import { supabase } from '@/libs/supabase'
import { Cena } from '@/models/Cena'
import { contarCenasDisponibles, contarPlatosPorRepartir, obtenerCenaProxima } from '@/service/ResumenService'
import { formatearFecha } from '@/libs/Fechas'
import ListaNoticias from '@/components/ListaNoticias'
import { useTranslation } from 'react-i18next'
import { impacto } from '@/libs/haptica'

export default function Home() {
  const theme = useTheme()
  const router = useRouter()
  const [cargado, setCargado] = useState(false)
  const [cantidadCenas, setCantidadCenas] = useState(0)
  const [platosRepartir, setPlatosRepartir] = useState(0)
  const [proximaCena, setProximaCena] = useState<Cena | null>(null)
  const [t,i18n] = useTranslation("global")

  async function cargarResumen() {
    try {
      const [cenas, platos, proxima] = await Promise.all([
        contarCenasDisponibles(),
        contarPlatosPorRepartir(),
        obtenerCenaProxima(),
      ])
      setCantidadCenas(cenas)
      setPlatosRepartir(platos)
      setProximaCena(proxima)
      setCargado(true)
    } catch (error) {
      console.log(`error al cargar el resumen: ${error}`)
    }
  }

  useFocusEffect(
    useCallback(() => {
      cargarResumen()
    }, [])
  )

  const pasadasDeProxima = proximaCena !== null && new Date(proximaCena.fecha).getTime() < Date.now()

  async function cerrarSesion() {
    impacto('medio')
    const { error } = await supabase.auth.signOut()
    if (error) {
      console.log(`error al cerrar la sesion: ${error}`)
      return
    }
    router.replace('/signin' as Href)
  }

  return (
    <View style={[styles.fondo, { backgroundColor: theme.colors.background }]}>
      <View style={styles.contenido}>
        <Text style={styles.titulo}>{t("comun.inicio")}</Text>

        <View style={[styles.seccion, { backgroundColor: theme.colors.primaryContainer }]}>
          <Text style={[styles.tituloSeccion, { color: theme.colors.onPrimaryContainer }]}>{t("comun.resumen")}</Text>
          <View style={styles.grid}>
            <View style={styles.fila}>
              <View style={[styles.carta, { backgroundColor: theme.colors.surface }]}>
                <Text style={[styles.cartaEtiqueta, { color: theme.colors.onSurfaceVariant }]}>{t("comun.cenasDisponibles")}</Text>
                <Text style={[styles.cartaValor, { color: theme.colors.onSurface }]}>{cargado ? cantidadCenas : t("comun.cargando")}</Text>
              </View>
              <View style={[styles.carta, { backgroundColor: theme.colors.surface }]}>
                <Text style={[styles.cartaEtiqueta, { color: theme.colors.onSurfaceVariant }]}>{t("comun.platosARepartir")}</Text>
                <Text style={[styles.cartaValor, { color: theme.colors.onSurface }]}>{cargado ? platosRepartir : t("comun.cargando")}</Text>
              </View>
            </View>
            <View style={styles.fila}>
              <View style={[styles.carta, { backgroundColor: theme.colors.surface }]}>
                <Text style={[styles.cartaEtiqueta, { color: theme.colors.onSurfaceVariant }]}>{t("comun.proximaCena")}</Text>
                <Text style={[styles.cartaValor, { color: theme.colors.onSurface }]}>
                  {cargado ? (proximaCena?.titulo ?? t("comun.sinCenasProximas")) : t("comun.cargando")}
                </Text>
                {cargado && proximaCena ? (
                  <Text style={[styles.cartaDetalle, { color: pasadasDeProxima ? theme.colors.error : theme.colors.primary }]}>{formatearFecha(proximaCena.fecha)}</Text>
                ) : null}
              </View>
            </View>
          </View>
        </View>

        <View style={[styles.seccion, { backgroundColor: theme.colors.secondaryContainer }]}>
          <Text style={[styles.tituloSeccion, { color: theme.colors.onSecondaryContainer }]}>{t("comun.noticias")}</Text>
          <ListaNoticias />
        </View>

        <View>
            <Button onPress={()=> i18n.changeLanguage("es")}>es</Button>
            <Button onPress={()=> i18n.changeLanguage("en")} >en</Button>
        </View>

        <View style={[styles.seccion, { backgroundColor: theme.colors.tertiaryContainer }]}>
          <Text style={[styles.tituloSeccion, { color: theme.colors.onTertiaryContainer }]}>{t("comun.sesion")}</Text>
          <Button mode="outlined" onPress={cerrarSesion} style={styles.botonLogout}>
            {t("comun.cerrarSesion")}
          </Button>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
  },
  contenido: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  seccion: {
    borderRadius: 16,
    padding: 12,
    gap: 8,
  },
  tituloSeccion: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  textoSeccion: {
    fontSize: 14,
  },
  grid: {
    gap: 8,
  },
  fila: {
    flexDirection: 'row',
    gap: 8,
  },
  carta: {
    flex: 1,
    borderRadius: 12,
    padding: 12,
    minHeight: 96,
    justifyContent: 'center',
    gap: 4,
  },
  cartaEtiqueta: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  cartaValor: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  cartaDetalle: {
    fontSize: 12,
    textAlign: 'center',
  },
  botonLogout: {
    marginBottom: 16,
  },
})