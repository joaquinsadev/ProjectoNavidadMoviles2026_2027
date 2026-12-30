import { StyleSheet } from 'react-native'
import { Tabs } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { MaterialCommunityIcons } from '@expo/vector-icons'

export default function _layout() {
  const [t] = useTranslation("global")
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="home"
        options={{
          title: t("comun.tabInicio"),
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="home" color={color as string} size={size} />,
        }}
      />
      <Tabs.Screen
        name="cenas"
        options={{
          title: t("comun.tabCenas"),
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="party-popper" color={color as string} size={size} />,
        }}
      />
    </Tabs>
  )
}

const styles = StyleSheet.create({})