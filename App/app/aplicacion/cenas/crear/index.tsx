import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Pressable, Image } from 'react-native'
import { Text, TextInput, Button, useTheme } from 'react-native-paper'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import type { Href } from 'expo-router'
import { useState } from 'react'
import { crearCena } from '@/service/CenasService'
import { useAuth } from '@/providers/AuthProvider'
import { useTranslation } from 'react-i18next'
import { notificar } from '@/libs/haptica'
import * as ImagePicker from 'expo-image-picker';

const ICONOS = ['party-popper','gift','gift-open','cake','cookie','star','heart','snowflake','tree','calendar','fire','fireplace'];
const ICONO_POR_DEFECTO = 'party-popper';
type NombreIcono = keyof typeof MaterialCommunityIcons.glyphMap;

type FormularioCena = {
  titulo: string
  fecha: string
  ubicacion: string
  icono: string | null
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
    icono: "gift",
  })
  const [imagegaleria, setimagegaleria] = useState<string | null>(null);

  function handlechange(campo: keyof FormularioCena, valor: string) {
    setFormulario((anterior) => ({ ...anterior, [campo]: valor }))
  }

  async function mandarformulario() {
    if (!sesion) {
      return
    }

    console.log(formulario.icono)
    try {
      await crearCena(
        sesion.user.id,
        formulario.titulo,
        formulario.fecha,
        formulario.ubicacion.trim() === '' ? null : formulario.ubicacion.trim(),
        formulario.icono
      )

      notificar('exito')
      router.replace('/aplicacion/cenas' as Href)
    } catch (error) {
      console.log(`error al crear la cena: ${error}`)
      notificar('error')
    }
  }

  async function escogerImagen() {
    const resultado = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

    if (!resultado.canceled && resultado.assets[0]) {
      setimagegaleria(resultado.assets[0].uri);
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

        <Text style={styles.etiquetaIcono}>{t("crearCena.etiquetaIcono")}</Text>

        <View style={[styles.previsualizacion, { borderColor: theme.colors.outline }]}>
          <MaterialCommunityIcons name={(formulario.icono ?? ICONO_POR_DEFECTO) as NombreIcono} size={48} color={theme.colors.primary} />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.selectorIconos}>
          {ICONOS.map((nombre) => (
            <Pressable
              key={nombre}
              onPress={() => handlechange('icono', nombre)}
              style={({ pressed }) => [
                styles.chip,
                {
                  borderColor: theme.colors.outline,
                  backgroundColor: formulario.icono === nombre ? theme.colors.primaryContainer : theme.colors.surface,
                },
              ]}
            >
              <MaterialCommunityIcons name={nombre as NombreIcono} size={28} color={theme.colors.primary} />
            </Pressable>
          ))}
        </ScrollView>

        <View>
          <Button onPress={escogerImagen}>Abrir galeria</Button>
          {imagegaleria && (
            <Image source={{ uri: imagegaleria }} style={styles.preview} />
          )}
        </View>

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
  etiquetaIcono: {
    alignSelf: 'flex-start',
    fontSize: 16,
    fontWeight: 'bold',
  },
  previsualizacion: {
    borderWidth: 2,
    borderRadius: 16,
    padding: 12,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectorIconos: {
    width: '100%',
  },
  chip: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 8,
    marginRight: 8,
  },
  boton: {
    width: '100%',
    borderRadius: 16,
  },
  botonContenido: {
    paddingVertical: 12,
  },
  preview: { width: 280, height: 210, borderRadius: 12 },
})