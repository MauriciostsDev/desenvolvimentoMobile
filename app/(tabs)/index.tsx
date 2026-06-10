import { useState } from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Card, Divider, Text, TextInput } from 'react-native-paper';
import { getMovie, MovieDetail } from '../../constants/api';

export default function BuscarFilme() {
  const [titulo, setTitulo] = useState('');
  const [filme, setFilme] = useState<MovieDetail | null>(null);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function buscar() {
    if (!titulo.trim()) return;
    setCarregando(true);
    setErro('');
    setFilme(null);
    try {
      const data = await getMovie(titulo.trim());
      if (data.Response === 'False') {
        setErro(data.Error ?? 'Filme não encontrado.');
      } else {
        setFilme(data);
      }
    } catch {
      setErro('Erro ao conectar com a API.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text variant="headlineSmall" style={styles.titulo}>Buscar Filme</Text>

      <TextInput
        label="Título do filme"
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
        Buscar
      </Button>

      {carregando && <ActivityIndicator animating size="large" color="#e94560" style={styles.loader} />}

      {erro ? <Text style={styles.erro}>{erro}</Text> : null}

      {filme && (
        <Card style={styles.card} elevation={4}>
          {filme.Poster !== 'N/A' && (
            <Image source={{ uri: filme.Poster }} style={styles.poster} resizeMode="cover" />
          )}
          <Card.Content style={styles.cardContent}>
            <Text variant="titleLarge" style={styles.nomeFilme}>{filme.Title}</Text>
            <Text variant="bodyMedium" style={styles.ano}>{filme.Year} • {filme.Runtime}</Text>

            <Divider style={styles.divider} />

            <InfoRow rotulo="Gênero" valor={filme.Genre} />
            <InfoRow rotulo="Diretor" valor={filme.Director} />
            <InfoRow rotulo="IMDB" valor={`⭐ ${filme.imdbRating}`} />

            <Divider style={styles.divider} />

            <Text variant="labelMedium" style={styles.labelSinopse}>SINOPSE</Text>
            <Text variant="bodyMedium" style={styles.sinopse}>{filme.Plot}</Text>
          </Card.Content>
        </Card>
      )}
    </ScrollView>
  );
}

function InfoRow({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <View style={styles.infoRow}>
      <Text variant="labelMedium" style={styles.rotulo}>{rotulo}:</Text>
      <Text variant="bodyMedium" style={styles.valor}>{valor}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { padding: 16, paddingBottom: 40 },
  titulo: { fontWeight: 'bold', color: '#1a1a2e', marginBottom: 16 },
  input: { marginBottom: 12, backgroundColor: '#fff' },
  botao: { marginBottom: 16 },
  loader: { marginVertical: 20 },
  erro: { color: '#e94560', textAlign: 'center', marginBottom: 12 },
  card: { backgroundColor: '#fff', borderRadius: 12, overflow: 'hidden' },
  poster: { width: '100%', height: 320 },
  cardContent: { padding: 16 },
  nomeFilme: { fontWeight: 'bold', color: '#1a1a2e', marginBottom: 4 },
  ano: { color: '#888', marginBottom: 12 },
  divider: { marginVertical: 12 },
  infoRow: { flexDirection: 'row', gap: 6, marginBottom: 6, flexWrap: 'wrap' },
  rotulo: { color: '#888', textTransform: 'uppercase' },
  valor: { color: '#1a1a2e', flex: 1 },
  labelSinopse: { color: '#888', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 },
  sinopse: { color: '#444', lineHeight: 22 },
});
