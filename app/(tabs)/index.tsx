import ModalUI from '@/components/Forms/Modal';
import { AnotacoesService, Notas } from '@/services/AnotaçõesService';
import { router, useFocusEffect } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useCallback, useEffect, useState } from 'react';
// Importamos o View nativo para evitar conflitos de estilo do template Themed
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function TabOneScreen() {
  const [ listas, setListas ] = useState<Notas[]>([]);
  
  //modal para deletar
  const [ ID, setID ] = useState("") 
  console.log("ID:", ID)

  //modal para escolher a cor 
  const [ modalCor, setModalCor ]  = useState(false)

    const cores = [
    '#c55b5bd0',
    '#ffe44bc0',
    '#ffaf1bb0',
    '#7cdd69b0',
    '#ff64f7ad',
    '#9860ffad',
    '#5f54ffad',

  ]

  const [ corSelecionada, setCorSelecionada ] = useState("")
  console.log("Cor Selecionada: ", corSelecionada)


  const [ modalAberto, setModalAberto ] = useState(false)
  useFocusEffect(
    useCallback(() => {
      verificaDados()
    }, [])

  );

  useEffect(() => {
    setCorSelecionada("")
  }, [modalCor == false])
  
  const verificaDados = () =>{
    const retorno = AnotacoesService.buscarTodasNotas()
    setListas(retorno)
  }

  const fecharModal = () => {
    setModalAberto(false)
    setModalCor(false)
    setID('')
  }

  const salvarCor = (id: string, cor: string) => {
    AnotacoesService.adicionarCor(id, cor)
    setModalCor(false)
    setCorSelecionada("")
    setID("")
  }
  
  const renderizarCard = ({ item } : { item: Notas }) => {
      const resumo = item.conteudo.replace(/<[^>]+>/g, "");
    return (
    
    // === Ao clickar ele usa o route.push que vai para o pathname e entrega parametros("params: { id: item.id }")
    <TouchableOpacity 
    style={
      [
      styles.card,
       { 
        backgroundColor: item.cor? item.cor : '#ffff',
        }
      ]
    }
    onPress={() => 
      router.push({
        pathname: "/editNota",
        params: { id: item.id }  
      }
    )}
    >
      <Text style={styles.title}>{item.titulo}</Text>
      <Text numberOfLines={1} style={styles.conteudo}>{resumo}</Text>

      <TouchableOpacity
      style={styles.btnEditColors}
      onPress={() => {
        setModalCor(true)
        setID(item.id)
      }}
      >
        <SymbolView
        name={{ios: 'paintpalette', android: 'palette', web: 'palette'}}
        tintColor={'white'}
        />
      </TouchableOpacity>

      <TouchableOpacity 
      style={styles.btnDelete}
      onPress={() => {
        setModalAberto(true)
        setID(item.id)
      }}
      >
        <SymbolView 
        name={{ios: 'delete.backward', android: 'delete', web: 'delete' }}
        tintColor={'#fff'}
        size={25}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  )}



  const renderModal = ()  =>{
    return(
      <SafeAreaView style={ styleModalDelete.conteiner }>
        <View style={ styleModalDelete.textAviso }>
          <Text style={{fontFamily: 'Roboto_Regular', fontSize: 20}}>Deseja Excluir Essa Nota?</Text>
        </View>
        <View style={ styleModalDelete.inputArea}>

          <TouchableOpacity 
          style={ styleModalDelete.botões}
          onPress={() =>{
            deleteNotasModal(ID)
          }}
          >
            <Text style={{ fontSize: 20, fontFamily: 'Roboto_Finin', color: '#ffe2e2' }}>Excluir?</Text>
            <SymbolView 
            name= {{ios: 'square.3.layers.3d.slash', android: 'layers_clear', web: 'layers_clear'}}
            size={30}
            tintColor={'#ffe2e2'}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    )
  }


    const renderEscolherCor = ( id: string) => {
    return (
      <SafeAreaView style={{width: '100%', height: '100%', gap: 20, alignItems: 'center'}}>
        <View style={styleModalCor.areaCores}>
          {cores.map((cor) => (
            <TouchableOpacity 
            key={cor}
            onPress={() => 
              {  
                if(corSelecionada === cor){ 
                  setCorSelecionada("#cecece") 
                }else{
                  setCorSelecionada(cor)
                }
              }
            }
            style={ 
              [ 
                styleModalCor.botoes, 
                {
                  backgroundColor: cor,
                  borderWidth: corSelecionada === cor? 3 : 0  || corSelecionada === corSelecionada? 0 : 3 
                } 
              ] 
            }
            />
          ))}
        </View>
        
        <View style={styleModalCor.areaBtn}>
          <TouchableOpacity 
          style={styleModalCor.btnConfirmar}
          onPress={() => {
            
            setID(id)
            salvarCor(ID, corSelecionada)
          }}
          >
            <Text style={{ fontFamily: 'Roboto_Regular', fontSize: 18  }}>Confirmar</Text>
            <SymbolView
            name={{ ios: 'checkmark', android: 'check', web: 'check' }}
            tintColor={'#050505'}
            size={30}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    )
  }


  const deleteNotasModal = ( id: string ) => {
    AnotacoesService.deletarNotasPeloId(id)
    fecharModal()
    verificaDados()
  } 



  return (
    <SafeAreaView style={{height: '100%', width: '100%'}}>
      <View 
      style={styles.container}>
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
      titulo='Aviso!'
      visible={modalAberto}
      onClose={fecharModal}
      onRender={renderModal}
      />

      <ModalUI 
      titulo='Escolha a cor!'
      visible={modalCor}
      onClose={fecharModal}
      onRender={renderEscolherCor}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    fontFamily: 'Roboto'
  },
  lista: {
    flex: 1, // Faz a lista ocupar todo o espaço vertical disponível
    width: '100%',
    fontFamily: 'Roboto'
  },
  listaContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40, // Espaço extra no final para conseguir rolar confortavelmente
  },
  card: {
    flex: 1,
    
    backgroundColor:  "#dfdfdf",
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
    backgroundColor: '#dc4040'
  },
  btnEditColors: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',

    marginLeft: 240,
    marginTop: 5,
    width: 30,
    height: 30,

    borderRadius: 30,
    backgroundColor: '#451ed1'
  }
});


const styleModalDelete = StyleSheet.create({
  conteiner:{

    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,

    width: '100%',
    height: '100%',
  },
  textAviso: {
    
    justifyContent: 'center',
    alignItems: 'center',
    height: '30%'
  },
  inputArea: {


  },

  text: {

  },
  botões: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',    

    width: 130,
    height: 40,
    gap: 5,
    backgroundColor: '#c73636',

    
    borderRadius: 30
  },

})


const styleModalCor = StyleSheet.create({
  areaCores: {
    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    gap: 8,
  },
  areaBtn: {
    width: 180,
    height: 40,


  },
  botoes: {

    width: 40,
    height: 40,

    borderWidth: 1,
    borderRadius: 50,

    borderColor: '#000'
  },
  btnConfirmar: {
    flexDirection: 'row',
    width: 190,
    height: 30,
    gap: 5,

    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: 50,
    borderWidth: 1,
    backgroundColor: '#80d66f'
  }

})