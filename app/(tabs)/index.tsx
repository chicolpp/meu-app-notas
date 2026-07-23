import ModalUI from '@/components/Forms/Modal';
import { AnotacoesService, Notas } from '@/services/AnotaçõesService';
import { router, useFocusEffect } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useCallback, useState } from 'react';
// Importamos o View nativo para evitar conflitos de estilo do template Themed
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function TabOneScreen() {
  const [listas, setListas] = useState<Notas[]>([]);
  
  const [ modalAberto, setModalAberto ] = useState(false)
 
  useFocusEffect(
    useCallback(() => {
      verificaDados();
    }, [])
  );

  const verificaDados = () =>{
    const retorno = AnotacoesService.buscarTodasNotas()
    setListas(retorno)
  }

  const renderizarCard = ({ item } : { item: Notas }) => (
    
    // === Ao clickar ele usa o route.push que vai para o pathname e entrega parametros("params: { id: item.id }")
    <TouchableOpacity 
    style={styles.card}
    onPress={() => 
      router.push({
        pathname: "/editNota",
        params: { id: item.id }  
      }
    )}
    >
      <Text style={styles.title}>{item.titulo}</Text>
      <Text numberOfLines={1} style={styles.conteudo}>{item.conteudo}</Text>

      <TouchableOpacity 
      style={styles.btnDelete}
      onPress={() => {
        
      }}
      >
        <SymbolView 
        name={{ios: 'delete.backward', android: 'delete', web: 'delete' }}
        tintColor={'#fff'}
        size={25}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const fecharModal = () => {

  }

  const renderModal = () =>{
    return(
      <SafeAreaView>
        
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={{height: '100%', width: '100%'}}>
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
      <ModalUI
      titulo='Excluir Anotação'
      visible={modalAberto}
      onClose={fecharModal}
      onRender={renderModal}
      />
    </SafeAreaView>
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
    flex: 1,
    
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
  btnDelete: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',

    marginLeft: 280,
    marginTop: 5,
    width: 30,
    height: 30,

    borderRadius: 30,
    backgroundColor: '#ee0000'
  }
});


const styleModal = StyleSheet.create({
  conteiner:{
    flex: 1,
    flexDirection: 'column',

    gap: 10
  },

  inputArea: {
    flex: 1,
    flexDirection: 'row',

    gap: 10

  },

  text: {

  },
  botões: {

  },

})
