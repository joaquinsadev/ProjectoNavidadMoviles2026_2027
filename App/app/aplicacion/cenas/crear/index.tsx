import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native'
import { Text, TextInput, Button, useTheme } from 'react-native-paper'
import { useRouter } from 'expo-router'
import type { Href } from 'expo-router'
import { useState } from 'react'
import { crearCena } from '@/service/CenasService'
import { useAuth } from '@/providers/AuthProvider'
import { useTranslation } from 'react-i18next'
import { notificar } from '@/libs/haptica'

type FormularioCena = {
  titulo: string
  fecha: string
  ubicacion: string
}

export default function crear() {
  const router = useRouter()
  const theme = useTheme()
  const { sesion } = useAuth()
  const [t] = useTranslation("global")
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

      notificar('exito')
      router.replace('/aplicacion/cenas' as Href)
    } catch (error) {
      console.log(`error al crear la cena: ${error}`)
      notificar('error')
    }
  }

  return (
    <KeyboardAvoidingView
      style={[styles.fondo, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.contenido}>
        <Text style={styles.titulo}>{t("crearCena.titulo")}</Text>
        <Text style={styles.subtitulo}>{t("crearCena.subtitulo")}</Text>

        <TextInput
          label={t("crearCena.etiquetaTitulo")}
          placeholder={t("crearCena.placeholderTitulo")}
          mode="outlined"
          style={styles.campo}
          value={formulario.titulo}
          onChangeText={(valor) => handlechange('titulo', valor)}
        />

        <TextInput
          label={t("crearCena.etiquetaFecha")}
          placeholder={t("crearCena.placeholderFecha")}
          mode="outlined"
          style={styles.campo}
          value={formulario.fecha}
          onChangeText={(valor) => handlechange('fecha', valor)}
        />

        <TextInput
          label={t("crearCena.etiquetaUbicacion")}
          placeholder={t("crearCena.placeholderUbicacion")}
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
          {t("crearCena.titulo")}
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