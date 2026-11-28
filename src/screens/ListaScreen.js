import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View
} from 'react-native';

import { listarProdutos } from '../api';
import { useFavoritos } from '../context/FavoritosContext';

export default function ListaScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const { favoritos, alternarFavorito } = useFavoritos();

  async function carregarProdutos() {
    setCarregando(true);
    setErro(null);

    try {
      const dados = await listarProdutos();
      setProdutos(dados);
    } catch (error) {
      setErro('Não foi possível carregar os produtos.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  if (carregando) {
    return (
      <View style={styles.centralizado}>
        <ActivityIndicator size="large" />
        <Text>Carregando produtos...</Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.centralizado}>
        <Text style={styles.erro}>{erro}</Text>

        <Pressable
          style={styles.botao}
          onPress={carregarProdutos}
        >
          <Text style={styles.textoBotao}>
            Tentar novamente
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      data={produtos}
      keyExtractor={(item) => String(item.id)}
      ListEmptyComponent={
        <Text style={styles.erro}>
          Nenhum produto encontrado.
        </Text>
      }
      renderItem={({ item }) => (
        <Pressable
          style={styles.item}
          onPress={() =>
            navigation.navigate('Detalhe', {
              produtoId: item.id
            })
          }
        >
          <Text style={styles.titulo}>{item.title}</Text>

          <Text>R$ {item.price}</Text>

          <Pressable onPress={() => alternarFavorito(item.id)}>
            <Text>
              {favoritos.includes(item.id)
                ? '★ Favorito'
                : '☆ Favoritar'}
            </Text>
          </Pressable>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },

  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  centralizado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },

  erro: {
    color: '#C62828',
    textAlign: 'center',
    padding: 16,
  },

  botao: {
    backgroundColor: '#2563EB',
    padding: 12,
    borderRadius: 8,
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
});