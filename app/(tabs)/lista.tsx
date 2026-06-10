import { useState } from 'react';
import { FlatList, Image, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Card, Text, TextInput } from 'react-native-paper';
import { MovieSummary, searchMovies } from '../../constants/api';

export default function ListarFilmes() {
  const [titulo, setTitulo] = useState('');
  const [filmes, setFilmes] = useState<MovieSummary[]>([]);
  const [total, setTotal] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function buscar() {
    if (!titulo.trim()) return;
    setCarregando(true);
    setErro('');
    setFilmes([]);
    setTotal('');
    try {
      const data = await searchMovies(titulo.trim());
      if (data.Response === 'False') {
        setErro(data.Error ?? 'Nenhum resultado encontrado.');
      } else {
        setFilmes(data.Search);
        setTotal(data.totalResults);
      }
    } catch {
      setErro('Erro ao conectar com a API.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineSmall" style={styles.titulo}>Listar Filmes</Text>

        <TextInput
          label="Título para pesquisar"
          value={titulo}
          onChangeText={setTitulo}
          mode="outlined"
          style={styles.input}
          onSubmitEditing={buscar}
          returnKeyType="search"
          right={titulo ? <TextInput.Icon icon="close" onPress={() => setTitulo('')} /> : null}
        />

        <Button
          mode="contained"
          onPress={buscar}
          loading={carregando}
          disabled={carregando || !titulo.trim()}
          style={styles.botao}
          buttonColor="#e94560"
        >
          Pesquisar
        </Button>

        {total ? (
          <Text variant="labelMedium" style={styles.total}>
            {total} resultado(s) encontrado(s)
          </Text>
        ) : null}

        {erro ? <Text style={styles.erro}>{erro}</Text> : null}
      </View>

      {carregando && <ActivityIndicator animating size="large" color="#e94560" style={styles.loader} />}

      <FlatList
        data={filmes}
        keyExtractor={(item) => item.imdbID}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => <CardFilme filme={item} />}
      />
    </View>
  );
}

function CardFilme({ filme }: { filme: MovieSummary }) {
  return (
    <Card style={styles.card} elevation={2}>
      <View style={styles.cardRow}>
        <Image
          source={{ uri: filme.Poster !== 'N/A' ? filme.Poster : 'https://via.placeholder.com/80x110?text=N%2FA' }}
          style={styles.poster}
          resizeMode="cover"
        />
        <View style={styles.cardInfo}>
          <Text variant="titleMedium" style={styles.nomeFilme} numberOfLines={2}>
            {filme.Title}
          </Text>
          <Text variant="bodySmall" style={styles.ano}>{filme.Year}</Text>
          <View style={styles.badge}>
            <Text variant="labelSmall" style={styles.badgeText}>{filme.Type}</Text>
          </View>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { padding: 16, backgroundColor: '#f5f5f5' },
  titulo: { fontWeight: 'bold', color: '#1a1a2e', marginBottom: 16 },
  input: { marginBottom: 12, backgroundColor: '#fff' },
  botao: { marginBottom: 8 },
  total: { color: '#888', marginBottom: 4 },
  erro: { color: '#e94560', textAlign: 'center', marginTop: 4 },
  loader: { marginVertical: 20 },
  lista: { paddingHorizontal: 16, paddingBottom: 24, gap: 10 },
  card: { backgroundColor: '#fff', borderRadius: 10, overflow: 'hidden' },
  cardRow: { flexDirection: 'row' },
  poster: { width: 80, height: 110 },
  cardInfo: { flex: 1, padding: 12, justifyContent: 'center', gap: 4 },
  nomeFilme: { fontWeight: 'bold', color: '#1a1a2e' },
  ano: { color: '#888' },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#e94560',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 4,
  },
  badgeText: { color: '#fff', textTransform: 'capitalize' },
});
