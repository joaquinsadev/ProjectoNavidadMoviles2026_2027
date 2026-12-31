import { View, StyleSheet, FlatList, RefreshControl } from 'react-native'
import { Text, Button, useTheme } from 'react-native-paper'
import { useLocalSearchParams } from 'expo-router'
import { useEffect, useCallback, useState } from 'react'
import { Plato } from '@/models/Plato'
import { Asignacion } from '@/models/Asignacion'
import { Invitado } from '@/models/Invitado'
import { Usuario } from '@/models/Usuario'
import { listarAsignaciones, asignarPlato } from '@/service/AsignacionesService'
import { listarInvitados, listarUsuarios } from '@/service/InvitadosService'
import { useAuth } from '@/providers/AuthProvider'
import { useTranslation } from 'react-i18next'
import { impacto, notificar } from '@/libs/haptica'

export default function detalle() {
  const theme = useTheme()
  const [t] = useTranslation("global")
  const params = useLocalSearchParams()
  const { sesion } = useAuth()

  const crudo = typeof params.plato === 'string' ? params.plato : undefined
  const plato: Plato | null = crudo ? JSON.parse(crudo) : null
  const cenaId = typeof params.cenaId === 'string' ? params.cenaId : undefined
  const hostId = typeof params.hostId === 'string' ? params.hostId : undefined

  const usuarioActualId = sesion?.user?.id ?? ''
  const esAnfitrion = usuarioActualId !== '' && usuarioActualId === hostId

  const [asignaciones, setAsignaciones] = useState<Asignacion[]>([])
  const [invitados, setInvitados] = useState<Invitado[]>([])
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [refresco, setRefresco] = useState(false)

  async function cargar() {
    if (!plato || !cenaId) {
      return
    }

    try {
      const datos = await listarAsignaciones(plato.id)
      setAsignaciones(datos)

      const lista = await listarInvitados(cenaId)
      setInvitados(lista)

      const todos = await listarUsuarios(usuarioActualId)
      setUsuarios(todos)
    } catch (error) {
      console.log(`error al cargar las asignaciones del plato: ${error}`)
    }
  }

  useEffect(() => {
    cargar()
  }, [plato?.id, cenaId])

  const onRefresh = useCallback(async () => {
    setRefresco(true)
    try {
      cargar()
    } finally {
      setRefresco(false)
    }
  }, [])

  function cambiartipo(tipo: string): string {
    return (tipo == "entrante") ? "tipoEntrante" : (tipo == "principal") ? "tipoPrincipal" : "tipoPostre"
  }

  function nombreDe(usuarioId: string): string {
    if (usuarioId === usuarioActualId) {
      return t("invitados.tu")
    }
    return usuarios.find((usuario) => usuario.id === usuarioId)?.nombre ?? t("invitados.invitado")
  }

  function nombreDeAsignado(asignacion: Asignacion): string {
    const invitado = invitados.find((item) => item.id === asignacion.invitado_id)
    if (!invitado) {
      return t("invitados.invitado")
    }
    return nombreDe(invitado.usuario_id)
  }

  const asignada = asignaciones.reduce((total, asignacion) => total + asignacion.cantidad, 0)
  const hayCupo = plato ? asignada < plato.cantidad : false
  const miInvitadoId = invitados.find((invitado) => invitado.usuario_id === usuarioActualId)?.id
  const yaAsignado = miInvitadoId !== undefined && asignaciones.some((asignacion) => asignacion.invitado_id === miInvitadoId)

  async function asignarme() {
    if (!plato || !miInvitadoId) {
      return
    }

    impacto('ligero')
    try {
      await asignarPlato(plato.id, miInvitadoId, 1)
      await cargar()
      notificar('exito')
    } catch (error) {
      console.log(`error al asignarse al plato: ${error}`)
      notificar('error')
    }
  }

  return (
    <View style={[styles.fondo, { backgroundColor: theme.colors.background }]}>

      {plato ? (
        <>
          <Text style={styles.titulo}>{plato.nombre}</Text>

          <View style={[styles.ficha, { backgroundColor: theme.colors.surfaceVariant }]}>
            <Text style={[styles.etiqueta, { color: theme.colors.onSurfaceVariant }]}>{t("detallePlato.etiquetaTipo")}</Text>
            <Text style={[styles.valor, { color: theme.colors.onSurface }]}>{t(`platos.crear.${cambiartipo(plato.tipo)}`)}</Text>

            <Text style={[styles.etiqueta, { color: theme.colors.onSurfaceVariant }]}>{t("detallePlato.etiquetaCantidad")}</Text>
            <Text style={[styles.valor, { color: theme.colors.onSurface }]}>{plato.cantidad}</Text>

            <Text style={[styles.etiqueta, { color: theme.colors.onSurfaceVariant }]}>{t("detallePlato.etiquetaAsignada")}</Text>
            <Text style={[styles.valor, { color: theme.colors.onSurface }]}>{asignada} / {plato.cantidad}</Text>
          </View>

          {esAnfitrion ? (
            <View style={[styles.apartado, { backgroundColor: theme.colors.surfaceVariant }]}>
              <Text style={styles.apartadoTitulo}>{t("detallePlato.asignados")}</Text>
              <FlatList
                data={asignaciones}
                keyExtractor={(asignacion) => asignacion.id}
                ListEmptyComponent={
                  <Text style={[styles.vacio, { color: theme.colors.onSurfaceVariant }]}>{t("detallePlato.vacioAsignados")}</Text>
                }
                renderItem={({ item }) => (
                  <View style={[styles.fila, { backgroundColor: theme.colors.surface }]}>
                    <Text style={[styles.nombre, { color: theme.colors.onSurface }]}>{nombreDeAsignado(item)}</Text>
                    <Text style={[styles.cantidadAsignada, { color: theme.colors.onSurfaceVariant }]}>{t("detallePlato.cantidadAsignada", { cantidad: item.cantidad })}</Text>
                  </View>
                )}
                refreshControl={<RefreshControl
                refreshing={refresco}
                onRefresh={onRefresh}
                colors={['#6200ee']}
                tintColor="#6200ee"
                ></RefreshControl>}
              />
            </View>
          ) : null}

          {!esAnfitrion && miInvitadoId !== undefined ? (
            <Button
              mode="outlined"
              disabled={yaAsignado || !hayCupo}
              onPress={asignarme}
              style={styles.botonAsignar}
            >
              {yaAsignado ? t("detallePlato.yaAsignado") : !hayCupo ? t("detallePlato.ocupado") : t("detallePlato.asignarme")}
            </Button>
          ) : null}
        </>
      ) : (
        <Text style={styles.vacio}>{t("detallePlato.noCargado")}</Text>
      )}

    </View>
  )
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
    paddingTop: 44,
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 12,
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  ficha: {
    width: '100%',
    borderRadius: 16,
    padding: 16,
    gap: 10,
  },
  etiqueta: {
    fontSize: 12,
    fontWeight: '600',
  },
  valor: {
    fontSize: 16,
  },
  apartado: {
    width: '100%',
    borderRadius: 16,
    padding: 16,
    gap: 6,
  },
  apartadoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  fila: {
    borderRadius: 12,
    padding: 12,
  },
  nombre: {
    fontSize: 16,
    fontWeight: '600',
  },
  cantidadAsignada: {
    fontSize: 14,
  },
  vacio: {
    fontSize: 14,
    textAlign: 'center',
  },
  botonAsignar: {
    marginTop: 4,
  },
})