import { View, Text, Button } from "react-native";

export default function DetailScreen({ navigation }) {
  return (
    <View style={{ marginTop: 50, padding: 20 }}>
      <Text>Pantalla Detalle</Text>

      <Button title="Volver" onPress={() => navigation.goBack()} />
    </View>
  );
}