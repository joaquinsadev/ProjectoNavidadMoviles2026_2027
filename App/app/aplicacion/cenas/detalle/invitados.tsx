import { useEffect, useState } from 'react'
import { View, StyleSheet } from 'react-native'
import { Text, Button, Modal, Portal, useTheme } from 'react-native-paper'
import { useAuth } from '@/providers/AuthProvider'
import { Invitado } from '@/models/Invitado'
import { Usuario } from '@/models/Usuario'
import { listarInvitados, listarUsuarios, obtenerUsuario, invitar } from '@/service/InvitadosService'

export default function Invitados({ cenaId, hostId }: { cenaId: string; hostId: string }) {
  const theme = useTheme()
  const { sesion } = useAuth()
  const usuarioActualId = sesion?.user?.id ?? ''
  const esAnfitrion = usuarioActualId !== '' && usuarioActualId === hostId

  const [invitados, setInvitados] = useState<Invitado[]>([])
  const [anfitrion, setAnfitrion] = useState<Usuario | null>(null)
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [modalVisible, setModalVisible] = useState(false)

  async function cargar() {
    try {
      const lista = await listarInvitados(cenaId)
      setInvitados(lista)

      const host = await obtenerUsuario(hostId)
      setAnfitrion(host)

      const todos = await listarUsuarios(usuarioActualId)
      setUsuarios(todos)
    } catch (error) {
      console.log(`error al cargar los invitados: ${error}`)
    }
  }

  useEffect(() => {
    cargar()
  }, [cenaId])

  const candidatos = usuarios.filter(
    (usuario) => usuario.id !== hostId && !invitados.some((invitado) => invitado.usuario_id === usuario.id),
  )

  function nombreDe(usuarioId: string): string {
    if (usuarioId === usuarioActualId) {
      return 'Tú'
    }
    return usuarios.find((usuario) => usuario.id === usuarioId)?.nombre ?? 'Invitado'
  }

  async function abrirModal() {
    await cargar()
    setModalVisible(true)
  }

  async function invitarUsuario(usuarioId: string) {
    try {
      await invitar(cenaId, usuarioId)
      await cargar()
      setModalVisible(false)
    } catch (error) {
      console.log(`error al invitar: ${error}`)
    }
  }

  return (
    <View style={styles.lista}>
      <View style={[styles.filaAnfitrion, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.etiqueta, { color: theme.colors.tertiary }]}>Anfitrión</Text>
        <Text style={[styles.nombre, { color: theme.colors.tertiary }]}>{anfitrion?.nombre ?? 'Anfitrión'}</Text>
      </View>

      {invitados.map((invitado) => (
        <View key={invitado.id} style={[styles.fila, { backgroundColor: theme.colors.surface }]}>
          <Text style={[styles.nombre, { color: theme.colors.onSurface }]}>{nombreDe(invitado.usuario_id)}</Text>
        </View>
      ))}

      {invitados.length === 0 ? (
        <Text style={[styles.vacio, { color: theme.colors.onSurfaceVariant }]}>Todavía no hay invitados.</Text>
      ) : null}

      {esAnfitrion ? (
        <Button mode="outlined" onPress={abrirModal} style={styles.botonAnadir}>
          Añadir
        </Button>
      ) : null}

      <Portal>
        <Modal
          visible={modalVisible}
          onDismiss={() => setModalVisible(false)}
          contentContainerStyle={[styles.modalContenido, { backgroundColor: theme.colors.background }]}
        >
          <Text style={styles.modalTitulo}>Añadir a la cena</Text>

          {candidatos.length === 0 ? (
            <Text style={[styles.vacio, { color: theme.colors.onSurfaceVariant }]}>
              No hay más usuarios que añadir.
            </Text>
          ) : (
            candidatos.map((usuario) => (
              <View key={usuario.id} style={styles.filaCandidato}>
                <Text style={styles.nombreCandidato}>{usuario.nombre}</Text>
                <Button mode="outlined" compact onPress={() => invitarUsuario(usuario.id)}>
                  Añadir
                </Button>
              </View>
            ))
          )}

          <Button mode="text" onPress={() => setModalVisible(false)}>
            Cerrar
          </Button>
        </Modal>
      </Portal>
    </View>
  )
}

const styles = StyleSheet.create({
  lista: {
    width: '100%',
    gap: 10,
  },
  filaAnfitrion: {
    borderRadius: 12,
    padding: 12,
    gap: 4,
  },
  fila: {
    borderRadius: 12,
    padding: 12,
  },
  etiqueta: {
    fontSize: 12,
    fontWeight: '600',
  },
  nombre: {
    fontSize: 16,
    fontWeight: '600',
  },
  vacio: {
    fontSize: 14,
    textAlign: 'center',
  },
  botonAnadir: {
    marginTop: 4,
  },
  modalContenido: {
    borderRadius: 16,
    margin: 24,
    padding: 16,
    gap: 12,
  },
  modalTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  filaCandidato: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nombreCandidato: {
    fontSize: 16,
    fontWeight: '600',
  },
})