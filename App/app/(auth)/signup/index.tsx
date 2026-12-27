import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native'
import { Text, TextInput, Button, useTheme } from 'react-native-paper'
import { Link, useRouter } from 'expo-router'
import type { Href } from 'expo-router'
import { useState } from 'react'
import { supabase } from '@/libs/supabase'

type FormularioSignup = {
  nombre: string
  email: string
  contrasena: string
  contrasenaConfirmacion: string
}



export default function signup() {
  const router = useRouter()
  const theme = useTheme()
  const [formulario, setFormulario] = useState<FormularioSignup>({
    nombre: '',
    email: '',
    contrasena: '',
    contrasenaConfirmacion: '',
  })
  const [mostrarContrasena, setMostrarContrasena] = useState(false)
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false)

  function handlechange(campo: keyof FormularioSignup, valor: string) {
    setFormulario((anterior) => ({ ...anterior, [campo]: valor }))
  }

  async function mandarformulario() {
    
    try {
      const {error : errorRegistro} = await supabase.auth.signUp({
        email:formulario.email,
        password:formulario.contrasena,
        options:{
          data:{
            name:formulario.nombre
          }
        }
      })

      if (errorRegistro) {
        throw errorRegistro
      }

      const {error: errorLogin} = await supabase.auth.signInWithPassword({
        email:formulario.email,
        password: formulario.contrasena
      })

      if (errorLogin) {
        throw errorLogin
      }

      router.replace('/aplicacion/cenas' as Href)

    } catch (error) {
      console.log(`ha ocurrido un error en el registro: ${error}`)
    }
  
  }


  return (
    <KeyboardAvoidingView
      style={[styles.fondo, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.contenido}>
        <Text style={styles.titulo}>Crear Cuenta</Text>
        <Text style={styles.subtitulo}>
          Prepáralo para estas fiestas, ¡será divertido!
          {'\n'}Completa tus datos para registrarte.
        </Text>

        <TextInput
          label="Nombre"
          placeholder="Tu nombre"
          mode="outlined"
          style={[styles.campoRelleno, { backgroundColor: theme.colors.surfaceVariant }]}
          autoCapitalize="words"
          value={formulario.nombre}
          onChangeText={(valor) => handlechange('nombre', valor)}
        />

        <TextInput
          label="Correo electrónico"
          placeholder="example@gmail.com"
          mode="outlined"
          style={[styles.campoRelleno, { backgroundColor: theme.colors.surfaceVariant }]}
          autoComplete="email"
          autoCapitalize="none"
          keyboardType="email-address"
          value={formulario.email}
          onChangeText={(valor) => handlechange('email', valor)}
        />

        <TextInput
          label="Contraseña"
          placeholder="••••••••"
          mode="outlined"
          style={styles.campoBorde}
          autoCapitalize="none"
          keyboardType="visible-password"
          secureTextEntry={!mostrarContrasena}
          right={
            <TextInput.Icon
              icon={mostrarContrasena ? 'eye-outline' : 'eye-off-outline'}
              onPress={() => setMostrarContrasena((v) => !v)}
              forceTextInputFocus={false}
            />
          }
          value={formulario.contrasena}
          onChangeText={(valor) => handlechange('contrasena', valor)}
        />

        <TextInput
          label="Confirmar contraseña"
          placeholder="••••••••"
          mode="outlined"
          style={styles.campoBorde}
          autoCapitalize="none"
          keyboardType="visible-password"
          secureTextEntry={!mostrarConfirmacion}
          right={
            <TextInput.Icon
              icon={mostrarConfirmacion ? 'eye-outline' : 'eye-off-outline'}
              onPress={() => setMostrarConfirmacion((v) => !v)}
              forceTextInputFocus={false}
            />
          }
          value={formulario.contrasenaConfirmacion}
          onChangeText={(valor) => handlechange('contrasenaConfirmacion', valor)}
        />

        <Button
          mode="contained"
          onPress={mandarformulario}
          style={styles.boton}
          contentStyle={styles.botonContenido}
        >
          Registrarme
        </Button>

        <View style={styles.pie}>
          <Text style={styles.pieTexto}>¿Ya tienes cuenta?</Text>
          <Link href="/signin">
            <Button mode="text" labelStyle={styles.enlace}>Inicia Sesión</Button>
          </Link>
        </View>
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
  campoRelleno: {
    width: '100%',
    borderRadius: 28,
  },
  campoBorde: {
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
  pie: {
    width: '100%',
    marginTop: 8,
  },
  pieTexto: {
    fontSize: 13,
  },
  enlace: {
    fontSize: 13,
    fontWeight: 'bold',
    alignSelf: 'flex-start',
  },
})