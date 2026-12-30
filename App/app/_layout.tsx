import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import { PaperProvider } from 'react-native-paper'
import { useTema } from '@/libs/Tema'
import AuthProvider from '@/providers/AuthProvider'
import i18next, { loadResources } from "i18next"
import { I18nextProvider } from "react-i18next"

import global_es from "../translations/ES/global.json"
import global_en from "../translations/EN/global.json"

i18next.init({
  interpolation:{escapeValue:false},
  lng:"es",
  resources: {
      es: { global: global_es },
      en: { global: global_en },
    },
})

export default function _layout() {
  return (
    <PaperProvider theme={useTema()}>
      <I18nextProvider i18n={i18next}>
      <AuthProvider>
        <Stack screenOptions={{
          headerShown:false
        }}>
            <Stack.Screen name='index'></Stack.Screen>
            <Stack.Screen name='(auth)/signin/index'></Stack.Screen>
            <Stack.Screen name='(auth)/signup/index'></Stack.Screen>
            <Stack.Screen name='aplicacion'></Stack.Screen>
        </Stack>
      </AuthProvider>
      </I18nextProvider>
    </PaperProvider>
  )
}

const styles = StyleSheet.create({})