import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';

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

export default function ListaProdutos() {
  const router = useRouter();

  function formatarPreco(preco: number) {
    return preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Produtos' }} />
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => router.push(`/produto/${item.id}`)}
          >
            <Image source={{ uri: item.imagem }} style={styles.imagem} />
            <View style={styles.info}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.preco}>{formatarPreco(item.preco)}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  lista: {
    padding: 16,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imagem: {
    width: 100,
    height: 100,
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
    gap: 6,
  },
  nome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  preco: {
    fontSize: 15,
    color: '#e94560',
    fontWeight: '600',
  },
});
