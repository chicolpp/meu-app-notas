import { router, useLocalSearchParams } from "expo-router";

import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import FormAnotacao from "../components/Forms/Form_anotacoes";

import { AnotacoesService } from "@/services/AnotaçõesService";

export default function EditarNotas(){
    const { id } = useLocalSearchParams()

    const idStr = id.toString()

    const [ titulo, setTitulo ] = useState("")
    const [ conteudo, setConteudo ] = useState("")
    const [  cor, setCor ] = useState("")
    const [ limpar, setLimpar] = useState(false)


    useEffect(() =>{
        if(!id){
            console.log("Error Id da nota não foi encrontrado!")
            return router.push("/(tabs)")
        }

        const nota = AnotacoesService.buscarPorID(idStr)

        if(nota){
            setTitulo(nota?.titulo)
            setConteudo(nota?.conteudo)
            setCor(nota?.cor)
        }


    },[])

    
    

    function editarNota(){
        AnotacoesService.editarAnotacoesLocalmente(idStr, titulo, conteudo, cor)
    }

    return (
        <SafeAreaView style={{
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
            onSalvar={editarNota}
            />
        </SafeAreaView>
    )

}