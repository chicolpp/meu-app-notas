import { SymbolView } from "expo-symbols";
import React from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";


type modalProps = {
    titulo: string

    visible: boolean
    onClose: () => void 
    onRender: (...args: any[]) => React.ReactNode
}


export default function ModalUI(
    {
        titulo,

        visible,
        onRender,
        onClose,
    } : modalProps){

    if(titulo.length > 15){
        throw new Error('Titulo muito grande para o modal')
    }

    return (
        <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={onClose}
        style={styles.modal}
        
        >
            <View style={styles.conteiner}>
                <View style={styles.areaTitulo}>
                    <View  ></View>
                    <Text style={styles.titulo}>{titulo}</Text>
                    <TouchableOpacity
                    style={styles.btnSair}
                    onPress={onClose}
                    >
                        <SymbolView
                        name={{ios: 'xmark', android: 'close', web: 'close'}}
                        tintColor={'#fff'}
                        size={35}
                        />
                    </TouchableOpacity>
                </View>


                <View style={styles.areaConteudo}> 
                    {onRender()}
                </View>
            </View>
        </Modal>
    )
}


const styles = StyleSheet.create({
    modal:{
        flex: 1,
        flexDirection: 'column',
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',

        width: 360,
        height: '40%',
        marginTop: 170
    },
    conteiner: {
        width: 340,
        height: 200,
        margin: 100,
        
        backgroundColor: '#475f96',
        gap: 10,

        borderRadius: 50
    },
    areaTitulo: {
        height: 60,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',

        borderColor: '#fff',
    },

    titulo: {
        fontSize: 26,
        fontFamily: 'Roboto_Largo',

        marginTop: 15,
        color: '#fff'
    },
    btnSair: {
        position: 'absolute',
        alignItems: 'center',
        width: 35,
        height: 35,

        borderRadius: 30,
        marginTop: 12,
        marginLeft: 270,
        backgroundColor: '#dc4040'
    },
    areaConteudo: {
        flex: 1,
        backgroundColor: "#dfdfdf",
        borderBottomEndRadius: 40,
        borderBottomStartRadius: 40,

    },
    btn: {

    }
})