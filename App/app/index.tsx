import { useEffect, useState } from 'react'
import { StyleSheet, Image, View } from 'react-native'
import { useRouter } from 'expo-router'
import type { Href } from 'expo-router'
import { useTema } from '@/libs/Tema'
import { useAuth } from '@/providers/AuthProvider'

export default function index() {
  const router = useRouter()
  const tema = useTema()
  const { loading, sesion } = useAuth()
  const [esperaCompleta, setEsperaCompleta] = useState(false)

  useEffect(() => {
    const tiempo = setTimeout(() => {
      setEsperaCompleta(true)
    }, 2000)
    return () => clearTimeout(tiempo)
  }, [])

  useEffect(() => {
    if (esperaCompleta && !loading) {
      router.replace((sesion ? '/aplicacion/cenas' : '/signin') as Href)
    }
  }, [esperaCompleta, loading, sesion, router])

  return (
    <View style={[styles.contenedor, { backgroundColor: tema.colors.background }]}>
      <Image source={require('../assets/images/Splash_Screen.jpeg')} style={styles.imagen} resizeMode="contain" />
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagen: {
    width: '80%',
    height: '80%',
  },
})