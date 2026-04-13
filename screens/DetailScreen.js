import { View, Button, Text } from "react-native";

export default function DetailScreen({navigation}){
    return(
        <View style={{marginTop:50, padding:20}}>
            <Text>Pantalla Detalle</Text>
            
            <Button title="Volver" onPress={() => navigation.goBack()}></Button>
        </View>
    );
}