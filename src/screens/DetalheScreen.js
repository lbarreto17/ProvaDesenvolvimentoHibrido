import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View
} from 'react-native';

import { buscarProduto } from '../api';
import { INTERVALO_ATUALIZACAO } from '../config';
import { listarAvaliacoes } from '../services/avaliacoes';

export default function DetalheScreen({ route }) {
  const { produtoId } = route.params;

  const [produto, setProduto] = useState(null);
  const [avaliacoes, setAvaliacoes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [carregandoAvaliacoes, setCarregandoAvaliacoes] = useState(true);
  const [erro, setErro] = useState(null);
  const [erroAvaliacoes, setErroAvaliacoes] = useState(null);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    let ativo = true;
    let buscando = false;

    async function carregarProduto(inicial = false) {
      if (buscando) return;

      buscando = true;

      if (inicial) {
        setCarregando(true);
        setProduto(null);
      }

      try {
        const dados = await buscarProduto(produtoId);

        if (ativo) {
          setProduto(dados);
          setErro(null);
        }
      } catch (error) {
        if (ativo) {
          setErro('Não foi possível carregar o produto.');
        }
      } finally {
        buscando = false;

        if (ativo) {
          setCarregando(false);
        }
      }
    }

    async function carregarAvaliacoes() {
      setCarregandoAvaliacoes(true);
      setErroAvaliacoes(null);
      setAvaliacoes([]);

      try {
        const dados = await listarAvaliacoes(produtoId);

        if (ativo) {
          setAvaliacoes(dados);
        }
      } catch (error) {
        if (ativo) {
          setErroAvaliacoes(
            'Não foi possível carregar as avaliações.'
          );
        }
      } finally {
        if (ativo) {
          setCarregandoAvaliacoes(false);
        }
      }
    }

    setErro(null);

    carregarProduto(true);
    carregarAvaliacoes();

    const intervalo = setInterval(() => {
      carregarProduto();
    }, INTERVALO_ATUALIZACAO);

    return () => {
      ativo = false;
      clearInterval(intervalo);
    };

  }, [produtoId, tentativa]);

  function tentarNovamente() {
    setTentativa((anterior) => anterior + 1);
  }

  if (carregando) {
    return (
      <View style={styles.centralizado}>
        <ActivityIndicator size="large" />
        <Text>Carregando produto...</Text>
      </View>
    );
  }

  if (!produto) {
    return (
      <View style={styles.centralizado}>
        <Text style={styles.erro}>
          {erro || 'Produto não encontrado.'}
        </Text>

        <Pressable
          style={styles.botao}
          onPress={tentarNovamente}
        >
          <Text style={styles.textoBotao}>
            Tentar novamente
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{produto.title}</Text>
      <Text>{produto.description}</Text>
      <Text>R$ {produto.price}</Text>

      {erro && (
        <Text style={styles.erro}>
          Não foi possível atualizar o produto.
        </Text>
      )}

      <Text style={styles.subtitulo}>Avaliações</Text>

      {carregandoAvaliacoes ? (
        <ActivityIndicator size="small" />
      ) : erroAvaliacoes ? (
        <View>
          <Text style={styles.erro}>
            {erroAvaliacoes}
          </Text>

          <Pressable
            style={styles.botao}
            onPress={tentarNovamente}
          >
            <Text style={styles.textoBotao}>
              Tentar novamente
            </Text>
          </Pressable>
        </View>
      ) : avaliacoes.length === 0 ? (
        <Text>Nenhuma avaliação ainda.</Text>
      ) : (
        avaliacoes.map((a) => (
          <Text key={a.id}>
            {'★'.repeat(a.nota)} {a.comentario}
          </Text>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  subtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 4,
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
    marginVertical: 12,
  },

  botao: {
    backgroundColor: '#2563EB',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
});