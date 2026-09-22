import { Text, View } from '@/components/Themed'
import * as SecureStore from "expo-secure-store"
import { StatusBar } from 'expo-status-bar'
import { useEffect, useState } from 'react'
import { Platform, StyleSheet, TextInput, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import api from '@/components/ApiClient/client'
import AreaDeCarregamento from '@/components/Forms/AreaCarregamento'
import { AnotacoesService } from '@/services/AnotaçõesService'
import { SymbolView } from 'expo-symbols'

type Usuario = {
  id: number,
  nome: string
}

export default function ModalScreen() {
  
  const [nome, setNome] = useState('')
  const [senha, setSenha] = useState('')

  // AREAS
  const [login, setLogin] = useState(false)
  const [sincro, setSincro] = useState(false)
  const [carregando, setCarregando] = useState(false)
  const [controle, setControle] = useState(0)

  console.log("\n\n--------------------------\n\nControle: ", controle)

  console.log("Login: ", login)
  console.log("Sincro: ", sincro)
  console.log("Carregando: ", carregando)


  const [usuario, setUsuario] = useState<Usuario | null>(null)

  console.log("usuario: ", usuario)

  // GATILHO PARA DISPARAR AS FUNÇÕES
  useEffect(() => {
    setControle(0)
    VerificarToken()
    
  }, []) 

  useEffect(() => {
    ControleArea()
    

  }, [controle])


  // ================= FUNÇÕES DE CONEXÃO COM API DE REQUISIÇÃO ======================= 

  // == LOGIN
  async function LoginAnotacoes(){
    try{
      const resposta = await api.post( 
        "/usuarios/login",
        {
          nome,
          senha
        }
      )
      await SecureStore.setItemAsync("token", resposta.data.token )
      console.log("Conexão Realizada com sucesso!: ",resposta.data)
      VerificarToken()

    }catch (error: any) {
        console.log("=====================\n Erro: Login \n")
        console.log(" Mensagem:", error.message)
        console.log("\n Status:", error.response?.status)
        console.log("\n Resposta:", error.response?.data)
    }
  }

  // === VERIFICAÇÃO DO TOKEN
  async function VerificarToken() {
    
    const token = await SecureStore.getItemAsync("token")
    console.log("token", token)
    if(!token){
        setControle(1)
        console.log("Inválido:", "SEM ACESSO!")
        return
    }
    
    try{
      const resposta = await api.get(
        "/usuarios/verificarToken",
        {
          headers:{
            Authorization: `Bearer ${token}`
          }
        }
      )
      console.log("Token verificado!")          
      console.log(resposta.data)
      
      const respostaUsuario = {
        id: resposta.data.usuario.id,
        nome: resposta.data.usuario.nome    
      }

      await SecureStore.setItemAsync("usuario", JSON.stringify(respostaUsuario))
      if(respostaUsuario){
        setUsuario(respostaUsuario)
      }
      setControle(2)
    }catch(error: any){
        console.log("Mensagem:", error.message)
        console.log("Status:", error.response?.status)
        console.log("Resposta:", error.response?.data)
        setControle(1)
    }
  }



  // == SINCRONIZAÇÃO DE DADOS
  async function SincronizacaoDeDadosAdicionar(){
    try{
      console.log("\n\n\n========= Sincronização INICIADA =============")
      const token = await SecureStore.getItemAsync("token")
      if(!token){
        console.log("Inválido:", "Sem a permissão necessária para acessar essa area!")
      }

        const notas = AnotacoesService.enviarSincronizado()
        console.log("notas: ", notas)


        const notasSincronizadas = await api.post(
          "/notes/enviarDados",
          {

            notas,
            idUsuario: usuario?.id
            
          },
          {
            headers:{
              Authorization: `Bearer ${token}`
            },
          }
        )



        console.log("Total de notas enviadas: ", notasSincronizadas.data.allNotes)
        console.log("Notas Atulizadas: ", notasSincronizadas.data.updateNotes)
        console.log("Notas Criadas: ", notasSincronizadas.data.creationNotes)
        
    }catch(error: any){
      console.log("Mensagem:", error.message)
      console.log("Status:", error.response?.status)
      console.log("Resposta:", error.response?.data) 
    }
  }
  
  
  async function SincronizacaoDeDadosSalvar(){
    try{
      const token = await SecureStore.getItemAsync("token")
      if(!token){
        return console.log("Inválido:", "Sem a permissão necessária para acessar essa area!")
      }


      const resposta = await api.get(`/notes/${usuario?.id}`,
        {
          headers:{
            Authorization: `Bearer ${token}`
          }
        }
      )

      console.log(resposta.data)

      AnotacoesService.salvarSincronizado(resposta.data)

    }catch(error: any){
      console.log("Mensagem:", error.message)
      console.log("Status:", error.response?.status)
      console.log("Resposta:", error.response?.data)
      
    }

  }

  // ======================= FUNÇÕES DE CONTROLE ======================
  async function ControleArea(){
    // ======= ESSENCIAL ========

    // 1 - Verificação
    if(controle === 0){
      setCarregando(true)
    }else{
      setCarregando(false)
    }
    // 2 - usuario não sincronizado
    if(controle === 1){
      setLogin(true)
    }else{
      setLogin(false)
    }
    // 3 - usuario sincronizado
    if(controle === 2){
      setSincro(true)
    }else{
      setSincro(false)
    }

    
  }
  
 return (
    <SafeAreaView style={styles.container}>
      
      {/* ===== AREA DE LOGIN =====*/}
      {controle == 1 && (
        <View style={styles.areaForm}>
          
          {/* Area do Titulo */}
          <View style={styles.tituloArea}>
            <Text style={styles.title}>Login</Text>
            <SymbolView 
            name={{ios: 'person.fill.viewfinder', android: 'person_search', web: 'person_search'}}
            tintColor={'white'}
            size={35}
            />
          </View>

          {/* Area dos Inputs */}
          <View style={styles.inputsArea}>
            <TextInput
            style={styles.inputComun}
            maxLength={10}
            placeholder='Digite o nome do usuario...'
            placeholderTextColor={'black'}
            value={nome}
            onChangeText={setNome}
            />
            <TextInput
            style={styles.inputComun}
            maxLength={10}
            placeholder='Digite a senha...'
            placeholderTextColor={'black'}
            value={senha}
            onChangeText={setSenha}
            />
          </View>

          <View style={styles.areaBotao}>
            <TouchableOpacity style={styles.botao}
            onPress={LoginAnotacoes}
            >
              <Text style={styles.btnText}>Salvar</Text>
              <SymbolView 
              name={{ ios: 'lock.open', android: 'login', web: 'login' }}
              size={35}
              tintColor={'white'}
              />
            </TouchableOpacity>
          </View>
          

          {/* Use a light status bar on iOS to account for the black space above the modal */}
          <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
        </View>
      )}
      {/* ===== AREA DE SINCRONIZAÇÃO ===== */}
      {controle == 2 && (
        <View style={styles.areaForm}>
          <View style={styles.tituloArea}>
            <Text style={styles.title}>Bem vindo {usuario?.nome}!</Text>
          </View>
          <View style={[styles.inputsArea, ]}>

            <View style={styles.areaTituloForms}>
              <Text style={[styles.title, {fontSize: 20, borderBottomWidth: 1, borderBottomColor: 'white'}]}>Sincronização De Dados</Text>
            </View>

            <View style={[styles.botoesSincro, {width: 300}]}>
              <TouchableOpacity style={[styles.botao, {width: 250} ]} onPress={SincronizacaoDeDadosAdicionar}>
                <Text style={[styles.btnText, {fontSize: 16}]}>Enviar Notas Para Nuvem</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={SincronizacaoDeDadosSalvar} style={[styles.botao, {width: 280} ]}>
                <Text style={[styles.btnText, {fontSize: 16}]}>Sincronizar Notas Localmente</Text>
              </TouchableOpacity>

              <TouchableOpacity
              style={{
                position: 'absolute',
                top: 165,
                right: -10,

                borderRadius: 30,
                borderWidth: 1.2,
                borderColor: '#000',
                backgroundColor: '#d33b3bed',
                width: 50,
                height: 50,
                alignItems: 'center',
                justifyContent: 'center'
              }}
              onPress={async () => { 
                try {
                  await SecureStore.deleteItemAsync('token')
                  VerificarToken()
                }catch(error){
                  console.log('Error ao deletar o token', error)
                }
                }}
              >
                <Text
                >Sair ?</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      {/* ===== AREA DE CARREGAMENTO ===== */}
      {controle == 0 && (
        <AreaDeCarregamento/>
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    paddingTop: 130  
    
  },
  areaForm:{
    flex: 1,
    alignItems: 'center',
    gap: 60,
    backgroundColor: '#4f6273',
    borderRadius: 50,
    height: '10%',
    maxHeight: '75%'
  },
  tituloArea: {
    flexDirection: "row",
    justifyContent: 'center',
    marginTop: 10, 
    padding: 20,      
    alignItems: 'center',  
    backgroundColor: '#4f6273',
    width: '90%',

    borderRadius: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#ffff'

  },
  title: {
    fontFamily: 'Roboto_Largo',
    fontSize: 24,      
    color: 'white',
    textAlign: 'center',


  },
  inputsArea: {
    width: '100%',
    alignItems: 'center',
               
    backgroundColor: '#4f6273',
    textAlign: 'center',
    gap: 10
  },
  inputComun: {
    textAlign: 'center',
    textAlignVertical: 'center',

    fontFamily: 'Roboto_Regular',
    width: '80%',
    fontSize: 16,
    color: 'black',
    backgroundColor: 'white',
    paddingVertical: 8,
    borderRadius: 10,

    alignItems: 'center',
    justifyContent: 'center'
  },
  areaBotao: {
    backgroundColor: '#4f6273'
  },
  botao: {

    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'center',
    textAlign: 'center',
    gap: 10,

    width: 200,
    height: 50,
    backgroundColor: '#4264ac',
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#000',

    alignItems: 'center',
    
  },

  btnText: {
    fontFamily: 'Roboto_Largo',
    fontSize: 18
  },


  areaTituloForms: {
    width: '80%',
    fontFamily: 'Roboto_Regular',

    backgroundColor: '#4f6273',
  },


  botoesSincro: {
    width: '80%',
    padding: 20,
    gap: 20,

    fontFamily: 'Roboto_Regular',
    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#ffff',
    borderRadius: 20,

    backgroundColor: '#4f6273'
  }
});

