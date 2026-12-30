import { View, StyleSheet, ScrollView } from 'react-native'
import { Text, Button, useTheme } from 'react-native-paper'
import { useRouter, useLocalSearchParams } from 'expo-router'
import type { Href } from 'expo-router'
import { Cena } from '@/models/Cena'
import { formatearFecha } from '@/libs/Fechas'
import Invitados from './invitados'
import { useTranslation } from 'react-i18next'

export default function detalle() {
  const theme = useTheme()
  const [t] = useTranslation("global")
  const params = useLocalSearchParams()
  const router = useRouter()
  const crudo = typeof params.cena === 'string' ? params.cena : undefined
  const cena: Cena | null = crudo ? JSON.parse(crudo) : null

  return (
    <View style={[styles.fondo, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.contenido}>
        {cena ? (
          <>
            <Text style={styles.titulo}>{cena.titulo}</Text>

            <View style={[styles.ficha, { backgroundColor: theme.colors.surfaceVariant }]}>
              <Text style={[styles.etiqueta, { color: theme.colors.onSurfaceVariant }]}>{t("detalleCena.etiquetaFecha")}</Text>
              <Text style={[styles.valor, { color: theme.colors.onSurface }]}>{formatearFecha(cena.fecha)}</Text>

              <Text style={[styles.etiqueta, { color: theme.colors.onSurfaceVariant }]}>{t("detalleCena.etiquetaUbicacion")}</Text>
              <Text style={[styles.valor, { color: theme.colors.onSurface }]}>{cena.ubicacion ?? t("detalleCena.sinUbicacion")}</Text>

              <Text style={[styles.etiqueta, { color: theme.colors.onSurfaceVariant }]}>{t("detalleCena.etiquetaCreada")}</Text>
              <Text style={[styles.valor, { color: theme.colors.onSurface }]}>{formatearFecha(cena.created_at)}</Text>

              <Text style={[styles.etiqueta, { color: theme.colors.onSurfaceVariant }]}>{t("detalleCena.etiquetaId")}</Text>
              <Text style={[styles.valor, { color: theme.colors.onSurface }]}>{cena.id}</Text>

              <Text style={[styles.etiqueta, { color: theme.colors.onSurfaceVariant }]}>{t("detalleCena.etiquetaHost")}</Text>
              <Text style={[styles.valor, { color: theme.colors.onSurface }]}>{cena.host_id}</Text>
            </View>

            <View style={[styles.apartado, { backgroundColor: theme.colors.surfaceVariant }]}>
              <Text style={styles.apartadoTitulo}>{t("detalleCena.invitados")}</Text>
              <Invitados cenaId={cena.id} hostId={cena.host_id} />
            </View>

            <View style={[styles.apartado, { backgroundColor: theme.colors.surfaceVariant }]}>
              <Text style={styles.apartadoTitulo}>{t("detalleCena.platos")}</Text>
              <Button
                mode="outlined"
                onPress={() => {
                  if (!cena) {
                    return
                  }
                  router.push(`/aplicacion/cenas/platos?cenaId=${encodeURIComponent(cena.id)}&hostId=${encodeURIComponent(cena.host_id)}` as Href)
                }}
              >
                {t("detalleCena.verPlatos")}
              </Button>
            </View>
          </>
        ) : (
          <Text style={styles.vacio}>{t("detalleCena.vacio")}</Text>
        )}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
  },
  contenido: {
    flexGrow: 1,
    padding: 24,
    gap: 16,
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  ficha: {
    width: '100%',
    borderRadius: 16,
    padding: 16,
    gap: 10,
  },
  etiqueta: {
    fontSize: 12,
    fontWeight: '600',
  },
  valor: {
    fontSize: 16,
  },
  apartado: {
    width: '100%',
    borderRadius: 16,
    padding: 16,
    gap: 6,
  },
  apartadoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  apartadoVacio: {
    fontSize: 14,
  },
  vacio: {
    fontSize: 15,
    textAlign: 'center',
    marginTop: 24,
  },
})