import { StyleSheet } from 'react-native'
import { Stack } from 'expo-router'

export default function _layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="crear/index" />
      <Stack.Screen name="detalle/index" />
      <Stack.Screen name="platos" />
    </Stack>
  )
}

const styles = StyleSheet.create({})