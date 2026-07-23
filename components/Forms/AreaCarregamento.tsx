import { ActivityIndicator, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function AreaDeCarregamento(){
    
    return (
        <SafeAreaView style={styles.areaDeCarregamento}>
          <ActivityIndicator size='large' color="#fff" />

          <Text>Carregando...</Text>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    areaDeCarregamento: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 100
    },
})