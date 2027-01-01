import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Image } from 'react-native'
import { Text, TextInput, Button, useTheme } from 'react-native-paper'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { crearPlato } from '@/service/PlatosService'
import { subirImagenPlato } from '@/service/ImagenesPlatosService'
import { TipoPlato } from '@/models/Plato'
import { useTranslation } from 'react-i18next'
import { seleccion, notificar } from '@/libs/haptica'
import * as ImagePicker from 'expo-image-picker';

type FormularioPlato = {
  nombre: string
  tipo: TipoPlato
  cantidad: string
}

export default function crear() {
  const router = useRouter()
  const theme = useTheme()
  const [t] = useTranslation("global")
  const params = useLocalSearchParams()
  const cenaId = typeof params.cenaId === 'string' ? params.cenaId : undefined
  const [formulario, setFormulario] = useState<FormularioPlato>({
    nombre: '',
    tipo: 'entrante',
    cantidad: '',
  })
  const [imagegaleria, setimagegaleria] = useState<string | null>(null);

  function handlechange(campo: 'nombre' | 'cantidad', valor: string) {
    setFormulario((anterior) => ({ ...anterior, [campo]: valor }))
  }

  function elegirTipo(tipo: TipoPlato) {
    seleccion()
    setFormulario((anterior) => ({ ...anterior, tipo }))
  }

  async function mandarformulario() {
    if (!cenaId) {
      return
    }

    try {
      const plato = await crearPlato(
        cenaId,
        formulario.nombre.trim(),
        formulario.tipo,
        formulario.cantidad.trim() === '' ? 1 : Number(formulario.cantidad.trim())
      )

      if (imagegaleria !== null) {
        await subirImagenPlato(cenaId, plato.id, imagegaleria)
      }

      notificar('exito')
      router.back()
    } catch (error) {
      console.log(`error al crear el plato: ${error}`)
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
        <Text style={styles.titulo}>{t("platos.crear.titulo")}</Text>
        <Text style={styles.subtitulo}>{t("platos.crear.subtitulo")}</Text>

        <TextInput
          label={t("platos.crear.etiquetaNombre")}
          placeholder={t("platos.crear.placeholderNombre")}
          mode="outlined"
          style={styles.campo}
          value={formulario.nombre}
          onChangeText={(valor) => handlechange('nombre', valor)}
        />

        <Text style={styles.etiquetaTipos}>{t("platos.crear.etiquetaTipo")}</Text>
        <View style={styles.filaTipos}>
          <Button
            mode={formulario.tipo === 'entrante' ? 'contained' : 'outlined'}
            onPress={() => elegirTipo('entrante')}
            style={styles.botonTipo}
          >
            {t("platos.crear.tipoEntrante")}
          </Button>
          <Button
            mode={formulario.tipo === 'principal' ? 'contained' : 'outlined'}
            onPress={() => elegirTipo('principal')}
            style={styles.botonTipo}
          >
            {t("platos.crear.tipoPrincipal")}
          </Button>
          <Button
            mode={formulario.tipo === 'postre' ? 'contained' : 'outlined'}
            onPress={() => elegirTipo('postre')}
            style={styles.botonTipo}
          >
            {t("platos.crear.tipoPostre")}
          </Button>
        </View>

        <TextInput
          label={t("platos.crear.etiquetaCantidad")}
          placeholder={t("platos.crear.placeholderCantidad")}
          mode="outlined"
          keyboardType="numeric"
          style={styles.campo}
          value={formulario.cantidad}
          onChangeText={(valor) => handlechange('cantidad', valor)}
        />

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
          {t("platos.crear.boton")}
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
  etiquetaTipos: {
    fontSize: 12,
    fontWeight: '600',
    alignSelf: 'flex-start',
    width: '100%',
  },
  filaTipos: {
    flexDirection: 'row',
    width: '100%',
    gap: 8,
  },
  botonTipo: {
    flex: 1,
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