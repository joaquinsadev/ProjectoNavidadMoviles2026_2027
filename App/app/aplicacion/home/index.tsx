import { View, StyleSheet } from 'react-native'
import { Button, Text, useTheme } from 'react-native-paper'
import { useRouter } from 'expo-router'
import type { Href } from 'expo-router'
import { supabase } from '@/libs/supabase'

export default function Home() {
  const theme = useTheme()
  const router = useRouter()

  async function cerrarSesion() {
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
        <Text style={styles.titulo}>Inicio</Text>
        <Button mode="outlined" onPress={cerrarSesion} style={styles.botonLogout}>
          Cerrar sesión
        </Button>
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
    padding: 24,
    justifyContent: 'space-between',
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  botonLogout: {
    marginBottom: 16,
  },
})