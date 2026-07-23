import { SymbolView } from "expo-symbols"
import React from "react"
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native"


type modalProps = {
    titulo: string

    visible: boolean
    onClose: () => void
    onRender: () => React.ReactNode
}


export default function ModalUI(
    {
        titulo,

        visible,
        onRender,
        onClose,
    } : modalProps){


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
                    <Text style={styles.titulo}>{titulo}</Text>
                    <TouchableOpacity
                    style={styles.btnSair}
                    onPress={onClose}
                    >
                        <SymbolView
                        name={{ios: 'xmark', android: 'close', web: 'close'}}
                        size={30}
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
        height: '100%',
        marginTop: 170
    },
    conteiner: {
        width: 340,
        height: 200,
        margin: 100,
        
        backgroundColor: '#475f96',

        borderRadius: 50
    },
    areaTitulo: {
        flex: 1,
        flexDirection: 'row',
        gap: 30,


        width: '100%',
    },
    titulo: {
        fontSize: 25,
        fontFamily: 'System',

        marginTop: 20,
        marginLeft: 65
    },
    btnSair: {
        alignItems: 'center',
        width: 30,
        height: 30,

        borderRadius: 30,

        backgroundColor: '#bd2626'
    },
    areaConteudo: {

        width: '100%',

        
    },
    btn: {

    }
})