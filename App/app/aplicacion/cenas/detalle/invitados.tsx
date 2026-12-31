import { useCallback, useEffect, useState } from 'react'
import { View, StyleSheet, FlatList, RefreshControl } from 'react-native'
import { Text, Button, Modal, Portal, useTheme } from 'react-native-paper'
import { useAuth } from '@/providers/AuthProvider'
import { Invitado } from '@/models/Invitado'
import { Usuario } from '@/models/Usuario'
import { listarInvitados, listarUsuarios, obtenerUsuario, invitar } from '@/service/InvitadosService'
import { useTranslation } from 'react-i18next'
import { impacto, notificar } from '@/libs/haptica'

export default function Invitados({ cenaId, hostId }: { cenaId: string; hostId: string }) {
  const theme = useTheme()
  const [t] = useTranslation("global")
  const { sesion } = useAuth()
  const usuarioActualId = sesion?.user?.id ?? ''
  const esAnfitrion = usuarioActualId !== '' && usuarioActualId === hostId

  const [invitados, setInvitados] = useState<Invitado[]>([])
  const [anfitrion, setAnfitrion] = useState<Usuario | null>(null)
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [modalVisible, setModalVisible] = useState(false)
  const [refresco,setRefresco] = useState(false)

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

  const onRefresh = useCallback(async () => {
    setRefresco(true);
    try {
      cargar()
    } finally {
      setRefresco(false);
    }
  }, []);

  const candidatos = usuarios.filter(
    (usuario) => usuario.id !== hostId && !invitados.some((invitado) => invitado.usuario_id === usuario.id),
  )

  function nombreDe(usuarioId: string): string {
    if (usuarioId === usuarioActualId) {
      return t("invitados.tu")
    }
    return usuarios.find((usuario) => usuario.id === usuarioId)?.nombre ?? t("invitados.invitado")
  }

  async function abrirModal() {
    impacto('ligero')
    await cargar()
    setModalVisible(true)
  }

  async function invitarUsuario(usuarioId: string) {
    try {
      await invitar(cenaId, usuarioId)
      await cargar()
      setModalVisible(false)
      notificar('exito')
    } catch (error) {
      console.log(`error al invitar: ${error}`)
      notificar('error')
    }
  }

  return (
    <View style={styles.lista}>
      <View style={[styles.filaAnfitrion, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.etiqueta, { color: theme.colors.tertiary }]}>{t("invitados.anfitrion")}</Text>
        <Text style={[styles.nombre, { color: theme.colors.tertiary }]}>{anfitrion?.nombre ?? t("invitados.anfitrion")}</Text>
      </View>

      <FlatList
        data={invitados}
        keyExtractor={(invitado) => invitado.id}
        ListEmptyComponent={
          <Text style={[styles.vacio, { color: theme.colors.onSurfaceVariant }]}>{t("invitados.vacio")}</Text>
        }
        renderItem={({ item }) => (
          <View style={[styles.fila, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.nombre, { color: theme.colors.onSurface }]}>{nombreDe(item.usuario_id)}</Text>
          </View>
        )}
        contentContainerStyle={styles.lista}
        refreshControl={<RefreshControl 
        refreshing={refresco}
        onRefresh={onRefresh}
        colors={['#6200ee']}
        tintColor="#6200ee"
        ></RefreshControl>}
      />

      {esAnfitrion ? (
        <Button mode="outlined" onPress={abrirModal} style={styles.botonAnadir}>
          {t("invitados.anadir")}
        </Button>
      ) : null}

      <Portal>
        <Modal
          visible={modalVisible}
          onDismiss={() => setModalVisible(false)}
          contentContainerStyle={[styles.modalContenido, { backgroundColor: theme.colors.background }]}
        >
          <Text style={styles.modalTitulo}>{t("invitados.modalTitulo")}</Text>

          {candidatos.length === 0 ? (
            <Text style={[styles.vacio, { color: theme.colors.onSurfaceVariant }]}>
              {t("invitados.sinCandidatos")}
            </Text>
          ) : (
            candidatos.map((usuario) => (
              <View key={usuario.id} style={styles.filaCandidato}>
                <Text style={styles.nombreCandidato}>{usuario.nombre}</Text>
                <Button mode="outlined" compact onPress={() => invitarUsuario(usuario.id)}>
                  {t("invitados.anadir")}
                </Button>
              </View>
            ))
          )}

          <Button mode="text" onPress={() => setModalVisible(false)}>
            {t("invitados.cerrar")}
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