import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native'
import { Text, TextInput, Button, useTheme } from 'react-native-paper'
import { useRouter } from 'expo-router'
import type { Href } from 'expo-router'
import { useState } from 'react'
import { crearCena } from '@/service/CenasService'
import { useAuth } from '@/providers/AuthProvider'

type FormularioCena = {
  titulo: string
  fecha: string
  ubicacion: string
}

export default function crear() {
  const router = useRouter()
  const theme = useTheme()
  const { sesion } = useAuth()
  const [formulario, setFormulario] = useState<FormularioCena>({
    titulo: '',
    fecha: '',
    ubicacion: '',
  })

  function handlechange(campo: keyof FormularioCena, valor: string) {
    setFormulario((anterior) => ({ ...anterior, [campo]: valor }))
  }

  async function mandarformulario() {
    if (!sesion) {
      return
    }

    try {
      await crearCena(
        sesion.user.id,
        formulario.titulo,
        formulario.fecha,
        formulario.ubicacion.trim() === '' ? null : formulario.ubicacion.trim()
      )

      router.replace('/aplicacion/cenas' as Href)
    } catch (error) {
      console.log(`error al crear la cena: ${error}`)
    }
  }

  return (
    <KeyboardAvoidingView
      style={[styles.fondo, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.contenido}>
        <Text style={styles.titulo}>Crear Cena</Text>
        <Text style={styles.subtitulo}>
          Programa una nueva cena y
          {'\n'}invita a tus amigos a unirse.
        </Text>

        <TextInput
          label="Título de la cena"
          placeholder="Cena de navidad"
          mode="outlined"
          style={styles.campo}
          value={formulario.titulo}
          onChangeText={(valor) => handlechange('titulo', valor)}
        />

        <TextInput
          label="Fecha y hora"
          placeholder="2026-12-24 19:00"
          mode="outlined"
          style={styles.campo}
          value={formulario.fecha}
          onChangeText={(valor) => handlechange('fecha', valor)}
        />

        <TextInput
          label="Ubicación (GPS)"
          placeholder="(x,y) opcional"
          mode="outlined"
          style={styles.campo}
          value={formulario.ubicacion}
          onChangeText={(valor) => handlechange('ubicacion', valor)}
        />

        <Button
          mode="contained"
          onPress={mandarformulario}
          style={styles.boton}
          contentStyle={styles.botonContenido}
        >
          Crear Cena
        </Button>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
  },
  contenido: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 16,
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  campo: {
    width: '100%',
    borderRadius: 28,
  },
  boton: {
    width: '100%',
    borderRadius: 16,
  },
  botonContenido: {
    paddingVertical: 12,
  },
})