import { StyleSheet } from 'react-native'
import { Tabs } from 'expo-router'

export default function _layout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="home" options={{ title: 'Home' }} />
      <Tabs.Screen name="cenas" options={{ title: 'Cenas' }} />
    </Tabs>
  )
}

const styles = StyleSheet.create({})