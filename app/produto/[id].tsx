import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';

const produtos = [
  {
    id: '1',
    nome: 'Notebook Gamer Pro',
    imagem: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400',
    descricao: 'Processador Intel Core i9, 32GB RAM, RTX 4070, SSD 1TB NVMe. Ideal para jogos AAA e edição profissional.',
    preco: 8999.99,
  },
  {
    id: '2',
    nome: 'Smartphone Ultra X',
    imagem: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
    descricao: 'Tela AMOLED 6.8", câmera 200MP, bateria 5000mAh, carregamento 100W. O mais avançado da linha.',
    preco: 4299.9,
  },
  {
    id: '3',
    nome: 'Headphone Noise Cancel',
    imagem: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    descricao: 'Cancelamento ativo de ruído, 30h de bateria, drivers 40mm, conexão multipoint Bluetooth 5.3.',
    preco: 1199.0,
  },
  {
    id: '4',
    nome: 'Smartwatch Fitness Pro',
    imagem: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    descricao: 'Monitor cardíaco, GPS integrado, resistente à água 50m, tela AMOLED always-on, 7 dias de bateria.',
    preco: 899.9,
  },
  {
    id: '5',
    nome: 'Teclado Mecânico RGB',
    imagem: 'https://images.unsplash.com/photo-1561112078-7d24e04c3407?w=400',
    descricao: 'Switches ópticos lineares, iluminação RGB por tecla, layout ABNT2, conexão USB-C destacável.',
    preco: 499.0,
  },
];

export default function DetalheProduto() {
  const { id } = useLocalSearchParams();
  const produto = produtos.find((p) => p.id === id);

  if (!produto) {
    return (
      <View style={styles.notFound}>
        <Stack.Screen options={{ title: 'Produto não encontrado' }} />
        <Text style={styles.notFoundText}>Produto não encontrado.</Text>
      </View>
    );
  }

  function formatarPreco(preco: number) {
    return preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  return (
    <ScrollView style={styles.container}>
      <Stack.Screen options={{ title: produto.nome }} />

      <Image source={{ uri: produto.imagem }} style={styles.imagem} />

      <View style={styles.conteudo}>
        <Text style={styles.nome}>{produto.nome}</Text>
        <Text style={styles.preco}>{formatarPreco(produto.preco)}</Text>

        <View style={styles.divisor} />

        <Text style={styles.labelDescricao}>Descrição</Text>
        <Text style={styles.descricao}>{produto.descricao}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  imagem: {
    width: '100%',
    height: 280,
    resizeMode: 'cover',
  },
  conteudo: {
    padding: 20,
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 8,
  },
  preco: {
    fontSize: 24,
    fontWeight: '700',
    color: '#e94560',
    marginBottom: 16,
  },
  divisor: {
    height: 1,
    backgroundColor: '#eee',
    marginBottom: 16,
  },
  labelDescricao: {
    fontSize: 14,
    fontWeight: '600',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  descricao: {
    fontSize: 16,
    color: '#444',
    lineHeight: 24,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundText: {
    fontSize: 18,
    color: '#888',
  },
});
