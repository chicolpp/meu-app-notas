import { SymbolView } from 'expo-symbols';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';


import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useColorScheme } from '@/components/useColorScheme';
import { AnotacoesService } from '@/services/AnotaçõesService';


export default function TabTwoScreen() {
  const [titulo, setTitulo] = useState('')
  const [conteudo, setConteudo] = useState('')
  const [cor, setCor] = useState('')

  const colorScheme = useColorScheme()

  function salvarLocal(titulo: string, conteudo: string, cor: string) {
    // .trim() pra limpar os espaços no inicio e no fim da variável (NÃO AFETA OS ESPAÇOS DO MEIO)
    const tituloLimpo = titulo?.trim()
    const conteudoLimpo = conteudo?.trim()
    

    if (!tituloLimpo || !conteudoLimpo){
      Alert.alert('Aviso!', 'Por favor preencha os dados corretamente!')
      return
    }  

    try{
      AnotacoesService.salvarAnotacoesLocalmente(tituloLimpo, conteudoLimpo, cor)
      Alert.alert('Sucesso', 'Salvo no dispositivo! e pronto para a sincronizar.')
      setTitulo('')
      setConteudo('')
    }catch(error: unknown){
      const mensagemErro = error instanceof Error ? error.message : 'Falha ao salvar'
      Alert.alert('Error', mensagemErro )
    }
  }


  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.form}>
        <Text style={{color: 'white', fontSize: 17}}>Editor:</Text>
        <View style={styles.areaEditor}>
            <TouchableOpacity style={styles.btnEdit}></TouchableOpacity>
            <TouchableOpacity style={styles.btnEdit}></TouchableOpacity>
            <TouchableOpacity style={styles.btnEdit}></TouchableOpacity>

        </View>
        <ScrollView style={styles.scrollView}>
          <View style={styles.inputsArea}>
            <TextInput 
              style={styles.inputTitulo}
              placeholder='Digite o titulo...'
              placeholderTextColor={ 'white' }
              maxLength={20}
              value={titulo}
              onChangeText={setTitulo}
              
            />
            <TextInput 
              style={styles.inputTextPrincipal}
              maxLength={500}
              multiline={true}
              placeholder='O que você está pensando?...'
              placeholderTextColor={ 'white' }
              textAlignVertical="top"
              value={conteudo}
              onChangeText={setConteudo}
            />

          </View>
        </ScrollView>

      </View>

      <TouchableOpacity
      style={styles.botaoVoador}
      onPress={() => salvarLocal(titulo, conteudo, cor)}
      >
        <Text>
          <SymbolView
          name={{ios: 'checkmark.arrow.trianglehead.clockwise', android: 'check', web: 'check' }}
          size={40}
          tintColor={'#fff'}
          />
        </Text>
      </TouchableOpacity>

    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  areaEditor: {
    flex: 1,
    flexDirection: 'row',
    justifyContent:'flex-start',


    width: '100%',
    height: 20,
    maxHeight: 50,
    padding: 10,
    gap: 10,

    borderRadius: 50,

    backgroundColor: '#ffff',
  },
  btnEdit:{
    backgroundColor: '#ff0000',
    width: 30,
    height: 30,

    borderRadius: 50
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  form:{
    flex: 1,
    justifyContent: 'flex-start',
    width: 350,
    borderRadius: 20,
    padding: 15,
    gap: 10,
  },
  inputsArea:{
    flex: 1,
    alignItems: 'stretch',
    justifyContent: 'flex-start',
    width: '100%',
    padding: 5,
    gap: 15
  },
  inputTitulo: {
    width: "100%",
    fontSize: 24,
    fontFamily: 'Georgia',
    fontWeight: 'bold',
    borderRadius: 10,
    color: 'white',
  },
  inputTextPrincipal:{
    width: '100%',
    minHeight: 300,
    fontSize: 20,
    color: 'white',
  },

  scrollView:{
    width: '100%'
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
  botaoVoador:{
    position: 'absolute',
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    right: 20,
    bottom: 20,
    backgroundColor: '#3f84dd',
    borderRadius: 28,
    elevation: 8, // Sombra para Android
    shadowColor: '#000', // Sombra para iOS
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  }
});
