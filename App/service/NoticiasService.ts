import { listarCenas } from '@/service/CenasService'
import { listarInvitados } from '@/service/InvitadosService'
import { listarPlatos } from '@/service/PlatosService'
import { Noticia } from '@/models/Noticia'

export async function noticiasCenasProximas(): Promise<Noticia[]> {
  const cenas = await listarCenas()
  const ahora = Date.now()
  const noticias: Noticia[] = []

  for (const cena of cenas) {
    const dias = Math.ceil((new Date(cena.fecha).getTime() - ahora) / 86400000)
    if (dias < 1) {
      continue
    }
    const esManana = dias === 1
    const prioridad = esManana ? 'alta' : dias <= 7 ? 'media' : 'baja'
    noticias.push({
      id: `${cena.id}-proxima`,
      clave: esManana ? "noticias.cenaProximaManana" : "noticias.cenaProximaEn",
      params: esManana ? { titulo: cena.titulo } : { titulo: cena.titulo, dias },
      prioridad,
    })
  }

  return noticias
}

export async function noticiasCenasSinInvitados(): Promise<Noticia[]> {
  const cenas = await listarCenas()
  const noticias: Noticia[] = []

  for (const cena of cenas) {
    const invitados = await listarInvitados(cena.id)
    if (invitados.length === 0) {
      noticias.push({
        id: `${cena.id}-sin-invitados`,
        clave: "noticias.cenaSinInvitados",
        params: { titulo: cena.titulo },
        prioridad: 'alta',
      })
    }
  }

  return noticias
}

export async function noticiasCenasSinPlatos(): Promise<Noticia[]> {
  const cenas = await listarCenas()
  const noticias: Noticia[] = []

  for (const cena of cenas) {
    const platos = await listarPlatos(cena.id)
    if (platos.length === 0) {
      noticias.push({
        id: `${cena.id}-sin-platos`,
        clave: "noticias.cenaSinPlatos",
        params: { titulo: cena.titulo },
        prioridad: 'media',
      })
    }
  }

  return noticias
}