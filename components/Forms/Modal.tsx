import { SymbolView } from "expo-symbols";
import React from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type modalProps = {
    titulo: string;
    visible: boolean;
    onClose: () => void; 
    onRender: (...args: any[]) => React.ReactNode;
};

export default function ModalUI({
    titulo,
    visible,
    onRender,
    onClose,
}: modalProps) {

    if (titulo.length > 20) {
        throw new Error('Titulo muito grande para o modal');
    }

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            {/* Camada externa para cobrir a tela e centralizar a caixa */}
            <View style={styles.overlay}>
                <View style={styles.conteiner}>
                    <View style={styles.areaTitulo}>
                        <Text style={styles.titulo}>{titulo}</Text>
                        
                        <TouchableOpacity
                            style={[styles.btnSair, { backgroundColor: '#dc4040' }]}
                            onPress={onClose}
                            activeOpacity={0.7}
                        >
                            <SymbolView
                                name={{ ios: 'xmark', android: 'close', web: 'close' }}
                                tintColor={'#fff'}
                                size={24}
                            />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.areaConteudo}> 
                        {onRender()}
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Fundo escurecido atrás do modal
        justifyContent: 'center',
        alignItems: 'center',
    },
    conteiner: {
        width: '85%',
        height: 220,
        backgroundColor: '#475f96',
        borderRadius: 25,
        overflow: 'hidden', // Evita que o conteúdo passe das bordas arredondadas
    },
    areaTitulo: {
        height: 60,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    titulo: {
        fontSize: 22,
        fontFamily: 'Roboto_Largo',
        color: '#fff',
    },
    btnSair: {
        position: 'absolute',
        right: 15,
        top: 12,
        width: 35,
        height: 35,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 20,
        zIndex: 10,
    },
    areaConteudo: {
        flex: 1,
        backgroundColor: "#dfdfdf",
        borderBottomEndRadius: 25,
        borderBottomStartRadius: 25,
    },
});