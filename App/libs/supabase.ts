import { createClient } from "@supabase/supabase-js"
import AsyncStorage from "@react-native-async-storage/async-storage"

const urlsupabase = process.env.EXPO_PUBLIC_SUPABASE_URL || ""
const publishkey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY || ""

export const supabase = createClient(urlsupabase,publishkey,{
    auth:{
        storage: AsyncStorage,
        autoRefreshToken:true,
        persistSession:true,
        detectSessionInUrl:false
    }
})