import { AnotacoesService, Notas } from '@/services/AnotaçõesService';
import { useEffect, useState } from 'react';
// Importamos o View nativo para evitar conflitos de estilo do template Themed
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TabOneScreen() {
  const [listas, setListas] = useState<Notas[]>([]);

  useEffect(() => {
    const dados = AnotacoesService.buscarTodasNotas();
    console.log("Notas carregadas do banco:", dados); 
    setListas(dados);
  }, []);

  const renderizarCard = ({ item }: { item: Notas }) => (
    <TouchableOpacity style={styles.card}>
      <Text style={styles.title}>{item.titulo}</Text>
      <Text numberOfLines={1} style={styles.conteudo}>{item.conteudo}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        //Aonde ira guardar a variavel
        data={listas}                
        renderItem={renderizarCard}      
        keyExtractor={(item) => item.id}  
        style={styles.lista}
        // contentContainerStyle garante que a lista se estique para renderizar múltiplos itens
        contentContainerStyle={styles.listaContainer}
        ListEmptyComponent={              
          <Text style={styles.textoVazio}>Nenhuma anotação criada ainda.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  lista: {
    flex: 1, // Faz a lista ocupar todo o espaço vertical disponível
    width: '100%',
  },
  listaContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40, // Espaço extra no final para conseguir rolar confortavelmente
  },
  card: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#eee',
    width: '100%', // Força o card a esticar na horizontal
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  conteudo: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  textoVazio: {
    textAlign: 'center',
    marginTop: 40,
    color: '#999',
  },
});
