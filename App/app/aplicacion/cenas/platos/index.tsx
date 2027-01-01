import { View, StyleSheet, FlatList, RefreshControl, Image, Pressable } from 'react-native'
import { Text, FAB, useTheme } from 'react-native-paper'
import { useRouter, useLocalSearchParams, useFocusEffect } from 'expo-router'
import type { Href } from 'expo-router'
import { useCallback, useState } from 'react'
import { Plato } from '@/models/Plato'
import { listarPlatos } from '@/service/PlatosService'
import { cargarImagenesDeCena } from '@/service/ImagenesPlatosService'
import { useAuth } from '@/providers/AuthProvider'
import { useTranslation } from 'react-i18next'
import { impacto } from '@/libs/haptica'

export default function platos() {
  const router = useRouter()
  const theme = useTheme()
  const [t] = useTranslation("global")
  const { sesion } = useAuth()
  const params = useLocalSearchParams()
  const cenaId = typeof params.cenaId === 'string' ? params.cenaId : undefined
  const hostId = typeof params.hostId === 'string' ? params.hostId : undefined
  const [platos, setPlatos] = useState<Plato[]>([])
  const [imagenes, setImagenes] = useState<Record<string, string>>({})
  const [refresco,setRefresco] = useState(false)

  async function cargarPlatos() {
    if (!cenaId) {
      return
    }

    try {
      const datos = await listarPlatos(cenaId)
      setPlatos(datos)
      const fotos = await cargarImagenesDeCena(cenaId)
      setImagenes(fotos)
    } catch (error) {
      console.log(`error al listar los platos: ${error}`)
    }
  }
  
  function cambiartipo(tipo:string):string{
    return (tipo == "entrante")?"tipoEntrante":(tipo == "principal")?"tipoPrincipal":"tipoPostre"
  }

  useFocusEffect(
    useCallback(() => {
      cargarPlatos()
    }, [cenaId])
  )

  const onRefresh = useCallback(async () => {
    setRefresco(true);
    try {
      cargarPlatos()
    } finally {
      setRefresco(false);
    }
  }, []);

  const esAnfitrion = !!sesion && sesion.user.id === hostId

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>{t("platos.titulo")}</Text>
      <FlatList
        data={platos}
        keyExtractor={(plato) => plato.id}
        ListEmptyComponent={
          <Text style={styles.vacio}>{t("platos.vacio")}</Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={[styles.item, { backgroundColor: theme.colors.surfaceVariant }]}
            onPress={() => {
              router.push(`/aplicacion/cenas/platos/detalle?plato=${encodeURIComponent(JSON.stringify(item))}&cenaId=${encodeURIComponent(cenaId ?? '')}&hostId=${encodeURIComponent(hostId ?? '')}` as Href)
            }}
          >
            <Image
              source={imagenes[item.id] ? { uri: imagenes[item.id] } : require('../../../../assets/images/pordefecto.jpg')}
              style={styles.foto}
              resizeMode="cover"
            />
            <Text style={styles.nombre}>{item.nombre}</Text>
            <Text style={styles.descripcion}>
              {t("platos.descripcion", { tipo: t(`platos.crear.${cambiartipo(item.tipo)}`), cantidad: item.cantidad })}
            </Text>
          </Pressable>
        )}
        refreshControl={<RefreshControl 
        refreshing={refresco}
        onRefresh={onRefresh}
        colors={['#6200ee']}
        tintColor="#6200ee"
        ></RefreshControl>}
      />
      {esAnfitrion ? (
        <FAB
          icon="plus"
          style={styles.botonPlus}
          onPress={() => {
            impacto('ligero')
            router.push(`/aplicacion/cenas/platos/crear?cenaId=${encodeURIComponent(cenaId ?? '')}` as Href)
          }}
        />
      ) : null}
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
  foto: {
    width: '100%',
    height: 160,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  descripcion: {
    fontSize: 14,
    paddingHorizontal: 12,
    paddingBottom: 12,
    lineHeight: 20,
  },
  botonPlus: {
    position: 'absolute',
    bottom: 24,
    right: 24,
  },
})