import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import { PaperProvider } from 'react-native-paper'
import { useTema } from '@/libs/Tema'
import AuthProvider from '@/providers/AuthProvider'

export default function _layout() {
  return (
    <PaperProvider theme={useTema()}>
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
    </PaperProvider>
  )
}

const styles = StyleSheet.create({})