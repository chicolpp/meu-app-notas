import ModalUI from '@/components/Forms/Modal';
import { AnotacoesService, Categoria, Notas } from '@/services/AnotaçõesService';
import { router, useFocusEffect, useTheme } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useCallback, useEffect, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function TabOneScreen() {

  // mudança de thema
  const { colors } = useTheme()

  // O que retorna dentro do flatList
  const [ listas, setListas ] = useState<Notas[]>([]);
  
  //modal para deletar
  const [ ID, setID ] = useState("") 
  console.log("ID Nota", ID)

  //modal para escolher a cor 
  const [ modalCor, setModalCor ]  = useState(false)

  // Categorias
  const [ categorias, setCategorias ] = useState<Categoria[]>([])
  const [ catSelecionada, setCatSelecionada] = useState<Categoria | null>()
  console.log("Categoria Selecionada ", catSelecionada)
  const [ modalAddCat, setModalAddCat ] = useState(false)

  //modalCategoria
  const [ catAddSelecionada, setCatAddSelecionada ] = useState(false)

  // cores de cada botão do modal de cor
  const cores = [
    'rgba(255, 137, 137, 0.82)',
    'rgba(254, 254, 133, 0.82)',
    'rgba(168, 255, 146, 0.82)',
    'rgba(71, 227, 201, 0.82)',
    'rgba(147, 154, 255, 0.82)',
    'rgba(211, 172, 253, 0.82)',
    'rgba(255, 167, 230, 0.82)',

  ]
  const [ corSelecionada, setCorSelecionada ] = useState("")

  // Area de Pesquisa
  const [ pesquisa, setPesquisa ] = useState("")
  console.log(pesquisa)

  const [ controlePesquisas, setControlePesquisas ] = useState(1)
  console.log("Controle De Pesquisas: ", controlePesquisas)

  const [ modalAberto, setModalAberto ] = useState(false)
  
  useFocusEffect(
    useCallback(() => {
      verificaDados()
    }, [])

  );

  useEffect(() => {
    setCorSelecionada("")
  }, [modalCor == false])

  
  useEffect(() => {
    verificaDados()

  }, [controlePesquisas])

  // VERIFICAÇÃO DO RETORNO DOS DADOS
  const verificaDados = () =>{


    const dados = AnotacoesService.buscarTodasCategorias()
    setCategorias(dados)

    // buscar todas as notas
    if(controlePesquisas === 1){
      const retorno = AnotacoesService.buscarTodasNotas()
      setListas(retorno)
    }

    // pesquisar as notas pelo id
    if( controlePesquisas === 2){
      const retorno = AnotacoesService.buscarPorTitulo(pesquisa)
      setListas(retorno)
    }
    
    if(controlePesquisas === 3){
      const retorno = AnotacoesService.todasNotasIDCategoria(catSelecionada?.id ?? "")
      console.log("Retorno: ", retorno)

      if(retorno){
        setListas(retorno)
      }
    }

    // mostrar as notas da categoria com o controle de pesquisas no 3 ele está na linha 297

  }

  // FUNÇÃO PARA FECHAR O MODAL
  const fecharModal = () => {
    setModalAberto(false)
    setModalCor(false)
    setModalAddCat(false)
    setID('')
  }

  // FUNÇÃO PARA SALVAR A COR
  const salvarCor = (id: string, cor: string) => {
    AnotacoesService.adicionarCor(id, cor)
    setModalCor(false)
    setCorSelecionada("")
    setID("")
  }
  

  // RENDERIZAÇÃO DAS NOTAS NO FLATLIST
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
      <Text 
      numberOfLines={1} 
      style={
        [
          styles.conteudo, 
          {
            color: item.cor === '#fff'? "#424242" : "#191919"
          }
        ]
      }
      >
      {resumo}
      </Text>



      <TouchableOpacity
      style={styles.btnAdicionarCat}
      onPress={() => {
        setModalAddCat(true)
        setID(item.id)
      }}
      >
        <SymbolView
        name={{ios: 'app.dashed', android: 'add_2', web: 'add_2'}}
        tintColor={'white'}
        size={30}
        />
      </TouchableOpacity>
      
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


  // MODAL PARA EXCLUIR AS NOTAS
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
            verificaDados()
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

  // MODA PRA ESCOLHER A COR DAS NOTAS
    const renderEscolherCor = ( id: string) => {
      console.log(id)
    return (
      <SafeAreaView style={{width: '100%', height: '100%', gap: 40, alignItems: 'center'}}>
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
            verificaDados()
          }}
          >
            <Text style={{ fontFamily: 'Roboto_Regular', fontSize: 18, color: 'white'  }}>Confirmar</Text>
            <SymbolView
            name={{ ios: 'checkmark', android: 'check', web: 'check' }}
            tintColor={'white'}
            size={30}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    )
  }

  const renderModalAddCategoria = () => {
  
    const [ modal, setModal ] = useState(false)

    const [ nota, setNota ] = useState<Notas | null>(null);
    console.log("NOTA: ", nota)
  
    const [ cat, setCat ] = useState<Categoria | null>(null);
    console.log("CAT: ", cat)
    const fecharModal = () => {
      setModal(false)
      setNota(null)
      setCat(null)
    }

    useEffect(() => {
      // 2. Trava de segurança: só busca se o ID realmente tiver um valor
      if (!ID) {
        console.log("ID não carregado. Abortando busca.");
        return;
      }

      // 3. Busca direta: se o ID mudou/chegou, busca os dados daquela nota
      const retornoNota = AnotacoesService.buscarPorID(ID);
      setNota(retornoNota); // Se retornar nulo, o estado reflete isso corretamente

      const retornoCat = AnotacoesService.buscarCatIdNota(ID);
      setCat(retornoCat);

    }, [ID]); // Executa sempre que o ID mudar

    const onRenderModal = () => (
      <View>

        <TouchableOpacity
        style={{ width: 100 ,alignItems: "center", justifyContent: 'center' }}
        onPress={() => {

        }}
        >

        </TouchableOpacity>
      </View>
    )

    return(
      <View style={StyleModalAddCat.container}>
        {!nota?.categoriaID || nota?.categoriaID === "SemCategoria" && (
          <ScrollView>
            <View style={{gap: 1}}>
              {!categorias.length && (
                <Text  style={{ fontSize: 19, fontFamily: 'Roboto_Regular' }}>
                  Sem nenhuma categoria cadastrada!
                </Text>
              )}
              {categorias.length > 0 && (
                <View style={{gap: 10}}>
                  {categorias.map((cat) => (
                    <TouchableOpacity
                    key={cat.id}
                      style={
                        [StyleModalAddCat.btnCategoria,
                          { 
                            backgroundColor: cat.cor? cat.cor : "#f2f0f0" 
                          }
                        ]
                      }
                    onPress={() => {
                      setModal(true)

                    }}
                    >
                      <Text  style={{ fontSize: 19, fontFamily: 'Roboto_Regular' }}>{ cat.nome }</Text>
                    </TouchableOpacity>
                  ))}

                    <ModalUI
                    titulo='Anexar Categoria?'
                    visible={modal}
                    onClose={fecharModal}
                    onRender={onRenderModal}
                    />
                </View>  
              )}

            </View>
          </ScrollView>
        )}

        {nota?.categoriaID != "SemCategoria" && (
          <View
          style={{
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 30
          }}
          >
            <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10
            }}
            >
              <Text
              style={{
                fontFamily: 'Roboto_Regular',
                fontSize: 14
              }}
              > Categoria já atrelada a essa nota!</Text>

              <View
              style={{
                borderColor: '#000',
                borderWidth: 1,
                borderRadius: 30,
                padding: 10
              }}
              >
                <Text
                style={{
                  fontFamily: 'Roboto_Largo',
                  fontSize: 14
                }}
                > Categoria: { cat?.nome }</Text>
              </View>


            </View>

            <View
            style={{
              flexDirection: 'row',
              gap: 10
            }}
            >
              <TouchableOpacity
              style={{
                width: 130,
                height: 30,
                backgroundColor: '#35b635',

                borderRadius: 50
              }}
              >
              <Text
              style={{
                fontFamily: 'Roboto_Regular',
                fontSize: 14
              }}
              >  </Text>
              </TouchableOpacity>

              <TouchableOpacity
              style={{
                width: 130,
                height: 30,
                backgroundColor: '#ba1616',

                borderRadius: 50
              }}
              >

              </TouchableOpacity>

            </View>

          </View>
        )}
        </View>
    )
  }
  // FUNÇÃO PARA DELETAR O MODAL
  const deleteNotasModal = ( id: string ) => {
    AnotacoesService.deletarNotasPeloId(id)
    fecharModal()
    verificaDados()
  } 



  return (
    <SafeAreaView style={{height: '100%', width: '100%', gap: 15, justifyContent: 'center', alignItems: 'center' }}>
      <View style={{ justifyContent: 'center', alignItems: 'center' }}>
        <View style={[ styles.areaDePesquisa, { borderColor: colors.border } ]}>
          <TextInput
          style={[styles.TxtInpt, { color: colors.text }]}
          value={pesquisa}
          onChangeText={(texto) => {
            setPesquisa(texto);

            if (texto.trim() !== "") {
              setControlePesquisas(2);
              verificaDados();
            } else {
              setControlePesquisas(1);
              verificaDados();
            }
          }}
          placeholder='Pesquise Pelo Titulo da Anotação...'
          placeholderTextColor={colors.text}
          />
        </View>
      </View>
      
      <View style={[ styles.telaCategorias, { borderColor: colors.border } ]}>
          <ScrollView horizontal={true}>
            <View style={{flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10, padding: 10}}>
              { categorias.map((cat) => (
                <TouchableOpacity 
                key={cat.id}
                onPress={() => {
                  console.log("categoria do map: ", cat)
                  console.log("categoria da variavel: ", catSelecionada)
                  
                  if (controlePesquisas === 3 ) {
                    setCatSelecionada(null);
                    setControlePesquisas(1);
                  } else {
                    setCatSelecionada(cat);
                    setControlePesquisas(3);                  
                  }                  
                }}

                style={[ styles.categoria, {
                  backgroundColor: catSelecionada?.id === cat?.id ? '#46983c' : '#dcdbdb',
                  
                } ]} 
                >
                  <Text
                  style={{fontSize: 17, fontFamily: 'Roboto_Regular', color: catSelecionada?.id === cat?.id ? '#ffffff' : '#050505',}}
                  numberOfLines={1}
                  >
                    {cat.nome}
                  </Text>
                </TouchableOpacity>
              )) 
              }
            </View>
          </ScrollView>
      </View>
      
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

      <ModalUI
      titulo='Selecionar Cat'
      visible={modalAddCat}
      onClose={fecharModal}
      onRender={renderModalAddCategoria}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    fontFamily: 'Roboto',
    gap: 10,
    width: "100%",
    
    borderRadius: 30
  },
  areaDePesquisa: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: 300,

    borderRadius: 50,
    borderWidth: 1,
  },

  TxtInpt:{
    width: 250,
    height: 40,

    fontFamily: 'Roboto_Finin',

  },

  btnPesquisa: {
    width: 30,
    height: 30,

    borderRadius: 50,
    backgroundColor: "#fff"
  },

  telaCategorias:{
    width: '100%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 20
  },

  categoria: {
    width: 120,
    height: 29,
    padding: 1,
    justifyContent: 'center',
    alignItems: 'center',

    borderRadius: 30

  },

  lista: {
    flex: 1, // Faz a lista ocupar todo o espaço vertical disponível
    width: '100%',
    fontFamily: 'Roboto',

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
    width: '100%', // Força o card a esticar na horizontal
  },
  title: {
    fontSize: 18,
    fontFamily: 'Roboto_Largo',
    color: '#000',
  },
  conteudo: {
    fontSize: 14,
    color: '#fff',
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
    width: 35,
    height: 35,


    borderWidth: 1,
    borderColor: '#151515',
    borderRadius: 30,
    backgroundColor: '#dc4040'
  },
  btnEditColors: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',

    marginLeft: 240,
    marginTop: 5,
    width: 35,
    height: 35,

    borderWidth: 1,
    borderColor: '#151515',
    borderRadius: 30,
    backgroundColor: '#451ed1'
  },
  btnAdicionarCat: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',

    marginLeft: 200,
    marginTop: 5,
    width: 35,
    height: 35,

    borderWidth: 1,
    borderColor: '#151515',
    borderRadius: 30,
    backgroundColor: '#27ac61'
  },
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
    gap: 4,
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
    backgroundColor: '#7ac66b'
  }

})

const StyleModalAddCat = StyleSheet.create({
  container: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',

    width: '100%',
    height: '100%',
    padding: 10,
    gap: 10

  },

  btnCategoria: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 230,
    height: 35,

    backgroundColor: '#bfbfbf',

    borderColor: '#7b7575',
    borderWidth: 1,
    borderRadius: 20,
  },
})