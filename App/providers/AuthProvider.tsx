import { supabase } from "@/libs/supabase"
import { Session } from "@supabase/supabase-js"
import { createContext, useContext, useEffect, useState } from "react"

type datosAutenticacion = {
    loading:boolean,
    sesion:Session | null
}

const authContext = createContext<datosAutenticacion>({
    loading:true,
    sesion:null
})

interface Props {
    children: React.ReactNode
}

export default function AuthProvider(props:Props) {
    const [cargando,setcargando] = useState(true)
    const [session,setsession] = useState<Session | null>(null)

    async function fetchSession() {
        const { error, data } = await supabase.auth.getSession()

        if(error){
            console.log(`error al obtener la sesion ${error}`)
        }

        if(data.session){
            setsession(data.session)
        }

        setcargando(false)

    }

    useEffect(()=>{
        fetchSession()

        const {data:authlistener} = supabase.auth.onAuthStateChange(async (_,session)=>{
            setsession(session)
            setcargando(false)
        })

        return ()=>{
            authlistener.subscription.unsubscribe()
        }

    },[])

    return (
        <authContext.Provider value={{loading:cargando,sesion:session}}>
            {props.children}
        </authContext.Provider>
    )

}

export const useAuth = ()=> useContext(authContext)