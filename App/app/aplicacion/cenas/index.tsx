import { View, StyleSheet, FlatList, Pressable, useColorScheme, RefreshControl } from 'react-native'
import { Text, List, FAB, useTheme } from 'react-native-paper'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import type { Href } from 'expo-router'
import { useCallback, useEffect, useState } from 'react'
import { Cena } from '@/models/Cena'
import { listarCenas, eliminarCena } from '@/service/CenasService'
import { formatearFecha } from '@/libs/Fechas'
import { useAuth } from '@/providers/AuthProvider'
import { useTranslation } from 'react-i18next'
import { impacto } from '@/libs/haptica'

const ICONO_POR_DEFECTO = 'party-popper';
type NombreIcono = keyof typeof MaterialCommunityIcons.glyphMap;

export default function Index() {
  const router = useRouter()
  const theme = useTheme()
  const scheme = useColorScheme()
  const { sesion } = useAuth()
  const [t] = useTranslation("global")
  const [cenas, setCenas] = useState<Cena[]>([])
  const azulInvitado = scheme === 'dark' ? '#1976D2' : '#B3E5FC'
  const [refresco,setRefresco] = useState(false)


  async function cargarCenas() {
    if (!sesion) {
      return
    }

    try {
      const datos = await listarCenas()
      setCenas(datos)
    } catch (error) {
      console.log(`error al listar las cenas: ${error}`)
    }
  }

  const onRefresh = useCallback(async () => {
    setRefresco(true);
    try {
      cargarCenas()
    } finally {
      setRefresco(false);
    }
  }, []);

  useEffect(() => {
    cargarCenas()
  }, [sesion])

  async function eliminarCenaDe(cena: Cena) {
    if (!sesion) {
      return
    }
    impacto('pesado')

    try {
      await eliminarCena(cena.id, sesion.user.id)
      setCenas((anterior) => anterior.filter((actual) => actual.id !== cena.id))
    } catch (error) {
      console.log(`error al eliminar la cena: ${error}`)
    }
  }

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>{t("cenas.titulo")}</Text>
      <FlatList
        data={cenas}
        keyExtractor={(cena) => cena.id}
        ListEmptyComponent={
          <Text style={styles.vacio}>{t("cenas.vacio")}</Text>
        }
        renderItem={({ item }) => (
          <List.Item
            title={item.titulo}
            description={formatearFecha(item.fecha)}
            style={[styles.item, { backgroundColor: item.host_id === sesion?.user?.id ? theme.colors.surfaceVariant : azulInvitado }]}
            onPress={() => router.push(`/aplicacion/cenas/detalle?cena=${encodeURIComponent(JSON.stringify(item))}` as Href)}
            left={() => (
              <MaterialCommunityIcons name={(item.icono ?? ICONO_POR_DEFECTO) as NombreIcono} size={24} color={theme.colors.primary} />
            )}
            right={() => (
              <Pressable
                onPress={() => eliminarCenaDe(item)}
                style={({ pressed }) => [styles.botonCruz, { backgroundColor: pressed ? theme.colors.outline : theme.colors.surface }]}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                accessibilityLabel={t("cenas.eliminarCena")}
                accessibilityRole="button"
              >
                <MaterialCommunityIcons name="close" size={22} color={theme.colors.error} />
              </Pressable>
            )}
          />
        )}
        refreshControl={<RefreshControl 
        refreshing={refresco}
        onRefresh={onRefresh}
        colors={['#6200ee']}
        tintColor="#6200ee"
        ></RefreshControl>}
      />
      <FAB
        icon="plus"
        style={styles.botonPlus}
        onPress={() => {
          impacto('ligero')
          router.push('/aplicacion/cenas/crear' as Href)
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    paddingTop: 44,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  vacio: {
    fontSize: 15,
    textAlign: 'center',
    marginTop: 24,
  },
  item: {
    marginHorizontal: 12,
    marginVertical: 6,
    borderRadius: 16,
  },
  botonCruz: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  botonPlus: {
    position: 'absolute',
    bottom: 24,
    right: 24,
  },
})