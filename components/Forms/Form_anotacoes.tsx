import { SymbolView } from "expo-symbols";
import { useEffect, useRef, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { actions, RichEditor, RichToolbar } from "react-native-pell-rich-editor";
import { SafeAreaView } from "react-native-safe-area-context";

type formAnotacao = {
    titulo: string,
    conteudo: string,
    cor: string,

    setTitulo: (text: string) => void,
    setConteudo: (text: string) => void,
    setCor: (text: string) => void,
    onSalvar: (titulo: string, conteudo: string, cor: string) => void
}

export default function FormAnotacao(
    {
        titulo,
        conteudo,
        cor,
        setTitulo,
        setConteudo,
        setCor,
        onSalvar
    }: formAnotacao
) {

    const editor = useRef<RichEditor>(null);
    const [mostrarEditor, setMostrarEditor] = useState(false);

    useEffect(() => {
        if (editor.current && conteudo) {
            editor.current.setContentHTML(conteudo);
        }
    }, []);

    const ligarEditor = () => {
        setMostrarEditor(true);
    }

    const desligarEditor = () => {
        setMostrarEditor(false);
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.form}>
                <ScrollView style={styles.scrollView}>
                    <View style={styles.inputsArea}>
                        <TextInput
                            style={styles.inputTitulo}
                            placeholder='Digite o titulo...'
                            placeholderTextColor={'#cccccc'}
                            maxLength={20}
                            value={titulo}
                            onChangeText={setTitulo}
                        />

                        <RichEditor
                            ref={editor}
                            initialContentHTML={conteudo}
                            placeholder="O que você está pensando?"
                            onChange={setConteudo}
                            onFocus={() => {
                                ligarEditor()
                            }}
                            onBlur={() => {
                                desligarEditor()
                            }}
                            editorStyle={{
                                color: '#ececec',
                                backgroundColor: '#000',
                            }}
                        />

                    </View>
                </ScrollView>

            </View>

            <TouchableOpacity
                style={styles.botaoVoador}
                onPress={() => onSalvar(titulo, conteudo, cor)}
            >
                <Text>
                    <SymbolView
                        name={{ ios: 'checkmark.arrow.trianglehead.clockwise', android: 'check', web: 'check' }}
                        size={40}
                        tintColor={'#fff'}
                    />
                </Text>
            </TouchableOpacity>

            {mostrarEditor && (
                <View style={styles.areaEditor}>
                    <RichToolbar
                        editor={editor}
                        actions={[
                            actions.setBold,
                            actions.setItalic,
                            actions.setUnderline,
                            actions.insertBulletsList,
                            actions.insertOrderedList,
                            actions.insertLink,
                        ]}
                        style={styles.toolbar}
                        iconTint="#fcfcfc"
                        selectedIconTint="#1976D2"
                        selectedButtonStyle={{
                            backgroundColor: "#d9ecff",
                            borderRadius: 10,
                        }}
                    />
                </View>
            )}
        </SafeAreaView>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%'
    },
    areaEditor: {
        position: 'absolute',
        marginBottom: 610,

        width: '100%',
        height: 50,
    },
    toolbar: {
        color: 'white',
        backgroundColor: '#000'
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },

    form: {
        flex: 1,
        justifyContent: 'flex-start',
        width: 350,
        borderRadius: 20,

        padding: 15,
        gap: 10,
    },
    inputsArea: {
        flex: 1,
        alignItems: 'stretch',
        justifyContent: 'flex-start',
        width: '100%',
        padding: 5,
        gap: 15
    },
    inputTitulo: {
        width: "100%",
        fontSize: 23,
        fontFamily: 'Roboto_Regular',
        borderRadius: 10,
        color: '#cccccc'
    },
    inputTextPrincipal: {
        width: '100%',
        fontFamily: 'Roboto_finin',
        minHeight: 300,
        fontSize: 20,
        color: '#ececec',
        backgroundColor: '#000'
    },

    scrollView: {
        width: '100%'
    },
    separator: {
        marginVertical: 30,
        height: 1,
        width: '80%',
    },
    botaoVoador: {
        position: 'absolute',
        width: 56,
        height: 56,
        alignItems: 'center',
        justifyContent: 'center',
        right: 20,
        bottom: 20,
        backgroundColor: '#3f84dd',
        borderRadius: 28,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    }
});