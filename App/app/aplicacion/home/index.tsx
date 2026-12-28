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

        <View style={[styles.seccion, { backgroundColor: theme.colors.primaryContainer }]}>
          <Text style={[styles.tituloSeccion, { color: theme.colors.onPrimaryContainer }]}>Resumen</Text>
          <View style={styles.grid}>
            <View style={styles.fila}>
              <View style={[styles.carta, { backgroundColor: theme.colors.surface }]}>
                <Text style={[styles.textoCarta, { color: theme.colors.onSurface }]}>Tarjeta 1</Text>
              </View>
              <View style={[styles.carta, { backgroundColor: theme.colors.surface }]}>
                <Text style={[styles.textoCarta, { color: theme.colors.onSurface }]}>Tarjeta 2</Text>
              </View>
            </View>
            <View style={styles.fila}>
              <View style={[styles.carta, { backgroundColor: theme.colors.surface }]}>
                <Text style={[styles.textoCarta, { color: theme.colors.onSurface }]}>Tarjeta 3</Text>
              </View>
              <View style={[styles.carta, { backgroundColor: theme.colors.surface }]}>
                <Text style={[styles.textoCarta, { color: theme.colors.onSurface }]}>Tarjeta 4</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={[styles.seccion, { backgroundColor: theme.colors.secondaryContainer }]}>
          <Text style={[styles.tituloSeccion, { color: theme.colors.onSecondaryContainer }]}>Noticias</Text>
          <Text style={[styles.textoSeccion, { color: theme.colors.onSecondaryContainer }]}>
            Todavía no hay noticias.
          </Text>
        </View>

        <View style={[styles.seccion, { backgroundColor: theme.colors.tertiaryContainer }]}>
          <Text style={[styles.tituloSeccion, { color: theme.colors.onTertiaryContainer }]}>Sesión</Text>
          <Button mode="outlined" onPress={cerrarSesion} style={styles.botonLogout}>
            Cerrar sesión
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
    minHeight: 90,
    justifyContent: 'center',
  },
  textoCarta: {
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  botonLogout: {
    marginBottom: 16,
  },
})