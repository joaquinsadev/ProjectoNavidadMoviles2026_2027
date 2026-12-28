import { StyleSheet } from 'react-native'
import { Tabs } from 'expo-router'
import { MaterialCommunityIcons } from '@expo/vector-icons'

export default function _layout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="home" color={color as string} size={size} />,
        }}
      />
      <Tabs.Screen
        name="cenas"
        options={{
          title: 'Cenas',
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="party-popper" color={color as string} size={size} />,
        }}
      />
    </Tabs>
  )
}

const styles = StyleSheet.create({})