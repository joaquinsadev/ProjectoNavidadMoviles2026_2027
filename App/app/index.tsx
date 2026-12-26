import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { Button } from 'react-native-paper'
import { supabase } from '@/libs/supabase'

export default function index() {
  const router = useRouter()
  
  return (
    <View>
      <View style={{marginTop:100}}></View>
      <Button onPress={()=> router.push("/signin")}>Ir a login</Button>
      <Button onPress={()=> router.push("/signup")} >Ir a registro</Button>
      <Button onPress={()=>{
        supabase.auth.signOut()
      }}>Cerrar Session</Button>


    </View>
  )
}

const styles = StyleSheet.create({})