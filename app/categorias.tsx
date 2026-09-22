import ModalUI from "@/components/Forms/Modal";
import { AnotacoesService, Categoria } from "@/services/AnotaçõesService";
import { useFocusEffect } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useCallback, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";



export default function Categorias () {

    const [ listas, setListas] = useState<Categoria[]>([])

    const [ btnCriarCatTest, setBtnCriarCatTest ] = useState(false)

    const [ nomeCat, setNomeCat ] = useState("")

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

    useFocusEffect(
        useCallback(() => {
            verificarDados()
        }, [])
    )


    const verificarDados = () => {
        const dados = AnotacoesService.buscarTodasCategorias()

        setListas(dados)
    }

    const fecharModal = () => {
        setBtnCriarCatTest(false)
        setCorSelecionada("")
        setNomeCat("")
        setModal(false)
    }


    const [ modal, setModal ] = useState(false)

    const modalEditarCat = () => {
        const [controleModal, setControleModal] = useState(0)

        return (
            <View
            style={styleModalEdit.areaModalEdit}
            >
                <TouchableOpacity
                style={styleModalEdit.btn}
                >
                    <Text
                    style={styleModalEdit.text}
                    >
                        Editar A Categoria
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                style={styleModalEdit.btn}
                >
                    <Text
                    style={styleModalEdit.text}
                    >
                        Ver Notas Da Categoria
                    </Text>
                </TouchableOpacity>
            </View>    
        )
    }

    const renderizarCard = ({ item } : { item: Categoria }) =>{ 

        const tamanho = AnotacoesService.tamanhoDeNotasEmCat(item.id)

        return (
            <View>
                <TouchableOpacity 
                style={[styles.card, { backgroundColor: item.cor }]}
                onPress={() => {
                    setModal(true)
                }}
                >
                    <Text style={styles.titulo}>{item.nome}</Text> 
                    <Text style={styles.titulo}>{tamanho}</Text> 
                </TouchableOpacity>

                <ModalUI
                titulo="Categoria"
                onClose={fecharModal}
                onRender={modalEditarCat}
                visible={modal} 
                />
            </View>
        )
    }

    const renderModalCat = () => {
        return(
            <View
            style={{
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                top: 20,
                gap: 10
            }}
            >
                <TextInput
                inputMode="text"
                placeholder="Nome da Categoria.."
                maxLength={30}
                value={nomeCat}
                onChangeText={setNomeCat}
                style={{
                    textAlign: 'center',
                    textDecorationStyle: 'double',
                                
                    width: 200,    
                    height: 40,
                    borderWidth: .8,
                    borderRadius: 20,
                    fontFamily: 'Roboto_Regular'    
                }}
                ></TextInput>

                <View
                style={{
                    flexDirection: 'row',
                    
                }}
                >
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

                    <View>
                        <TouchableOpacity
                        onPress={() => {
                            criarCat(nomeCat, corSelecionada)
                            fecharModal()
                            verificarDados()
                        }}
                        style={{ 
                            width: 170, height: 30, backgroundColor: '#98d579', 
                            borderRadius: 30, borderWidth: 0.8,
                            alignItems: 'center', justifyContent: 'center'
                        }}
                        >
                            <Text style={{fontFamily: 'Roboto_Regular', fontSize: 18}}>Salvar</Text>
                        </TouchableOpacity>
                    </View>

            </View>
        )
    }


    // COISAS DO DESENVOLVIMENTO
    const criarCat = (nome: string, cor: string) => {
        AnotacoesService.criarCategoria(nome, cor)
    }

    return (
    <SafeAreaView style={{height: '100%', width: '100%', gap: 10 }}>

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

        <TouchableOpacity        
        style={
            {
                position: 'absolute',
                bottom: 50,
                right: 20,
                
                width: 55,
                height: 55,
                backgroundColor: '#316ee8',
                borderRadius: 50
                
            }
        }
        onPress={() => setBtnCriarCatTest(true)}
            
        >
            <SymbolView
            name={{ios: 'app.dashed', android: 'add_2', web: 'add_2'}}
            tintColor={'white'}
            size={55}
            />
        </TouchableOpacity>

        <ModalUI
        onClose={fecharModal}
        onRender={renderModalCat}
        titulo="Criar Categoria"
        visible={btnCriarCatTest}
        />

    </SafeAreaView>

    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',

        width: '100%',
        height: '100%',

    },

    lista: {
        padding: 10,
        width: '100%',
        height: '100%'

    },

    listaContainer: {

    },

    textoVazio: {
        
        marginTop: 220,
        fontFamily: 'Roboto_Regular',
        fontSize: 16,
        color: '#fff'
        
    },

    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        height: 60,
        padding: 15,
        marginTop: 20,


        backgroundColor: '#fff',
        borderRadius: 10,
    },

    titulo: {
        fontSize: 16,
        fontFamily: 'Roboto_Largo'
    }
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
    backgroundColor: '#7ac66b'
  }

})


const styleModalEdit = StyleSheet.create({
    areaModalEdit: {
        alignItems: 'center',
        justifyContent: 'center',

        padding: 20,
        gap: 10
    },

    btn: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 200,
        height: 45,

        backgroundColor: "#4466b0",
        borderRadius: 40,
        borderWidth: 1.5,
    },

    text: {
        fontFamily: 'Roboto_Regular',
        fontSize: 14,
        color: '#fff',
    }
})