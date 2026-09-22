import { Alert } from 'react-native';


import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import FormAnotacao from '@/components/Forms/Form_anotacoes';
import { AnotacoesService } from '@/services/AnotaçõesService';


export default function TabTwoScreen() {
  const [titulo, setTitulo] = useState('')
  const [conteudo, setConteudo] = useState('')
  const [cor, setCor] = useState('')
  const [limpar, setLimpar] = useState(false)

  const salvarLocal = () => {
    // .trim() pra limpar os espaços no inicio e no fim da variável (NÃO AFETA OS ESPAÇOS DO MEIO)
    const tituloLimpo = titulo?.trim()
    const conteudoLimpo = conteudo?.trim()
    

    if (!tituloLimpo || !conteudoLimpo){
      Alert.alert('Aviso!', 'Por favor preencha os dados corretamente!')
      return
    }  
    try{
      AnotacoesService.salvarAnotacoesLocalmente(tituloLimpo, conteudoLimpo, cor)
      setTitulo('')
      setConteudo('')
      setLimpar(true)
      setCor('')
    }catch(error: unknown){
      const mensagemErro = error instanceof Error ? error.message : 'Falha ao salvar'
      Alert.alert('Error', mensagemErro )
    }
  }


  return (
    <SafeAreaView 
    style={{
      height: '100%',
      width: '100%',
      marginBottom: 200
      }}>


      <FormAnotacao
      titulo={titulo}
      conteudo={conteudo}
      cor={cor}
      limpar={limpar}
      setTitulo={setTitulo}
      setConteudo={setConteudo}
      setCor={setCor}
      onSalvar={salvarLocal}
      />
    </SafeAreaView>
  )
}