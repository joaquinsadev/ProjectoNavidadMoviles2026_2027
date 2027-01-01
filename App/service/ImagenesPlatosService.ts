import { supabase } from "@/libs/supabase"
import { File } from "expo-file-system"

const BUCKET_FOTOS = 'fotos-platos'
const EXTENSIONES_SOPORTADAS = ['png', 'jpg', 'jpeg', 'webp', 'heic', 'heif']

const MIMES_SOPORTADOS: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  heic: 'image/heic',
  heif: 'image/heif',
}

export function rutaDeImagen(cenaId: string, platoId: string, extension: string): string {
  return `${cenaId}/${platoId}.${extension}`
}

function extensionDeUri(uri: string): string {
  const nombre = uri.split('?')[0].split('#')[0]
  const indicePunto = nombre.lastIndexOf('.')
  if (indicePunto === -1) {
    return 'jpg'
  }
  const extension = nombre.slice(indicePunto + 1).toLowerCase()
  return EXTENSIONES_SOPORTADAS.includes(extension) ? extension : 'jpg'
}

const EXPIRACION_FIRMA_SEGUNDOS = 3600

async function nombresDeCarpeta(cenaId: string): Promise<string[]> {
  const { data, error } = await supabase.storage
    .from(BUCKET_FOTOS)
    .list(cenaId)

  if (error) {
    console.log(error)
    throw error
  }

  return (data ?? []).map((objeto) => objeto.name)
}

export async function cargarImagenPlato(cenaId: string, platoId: string): Promise<string | null> {
  const nombres = await nombresDeCarpeta(cenaId)
  const nombre = nombres.find((valor) => valor.startsWith(`${platoId}.`))

  if (!nombre) {
    return null
  }

  const { data, error } = await supabase.storage
    .from(BUCKET_FOTOS)
    .createSignedUrl(`${cenaId}/${nombre}`, EXPIRACION_FIRMA_SEGUNDOS)

  if (error) {
    console.log(error)
    throw error
  }

  if (!data) {
    return null
  }

  return data.signedUrl
}

export async function cargarImagenesDeCena(cenaId: string): Promise<Record<string, string>> {
  const nombres = await nombresDeCarpeta(cenaId)

  const firmadas = await Promise.all(
    nombres.map(async (nombre) => {
      const { data, error } = await supabase.storage
        .from(BUCKET_FOTOS)
        .createSignedUrl(`${cenaId}/${nombre}`, EXPIRACION_FIRMA_SEGUNDOS)

      if (error || !data) {
        console.log(error)
        return null
      }

      return { platoId: nombre.split('.')[0], url: data.signedUrl }
    })
  )

  const imagenes: Record<string, string> = {}
  for (const entrada of firmadas) {
    if (entrada !== null) {
      imagenes[entrada.platoId] = entrada.url
    }
  }

  return imagenes
}

export async function subirImagenPlato(cenaId: string, platoId: string, uri: string): Promise<string> {
  const extension = extensionDeUri(uri)
  const ruta = rutaDeImagen(cenaId, platoId, extension)
  const contenido = await new File(uri).arrayBuffer()

  const { error } = await supabase.storage
    .from(BUCKET_FOTOS)
    .upload(ruta, contenido, {
      contentType: MIMES_SOPORTADOS[extension],
      upsert: false,
    })

  if (error) {
    console.log(error)
    throw error
  }

  return ruta
}
