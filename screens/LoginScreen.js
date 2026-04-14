import { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginScreen({ setLogueado }) {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    if (usuario === "admin" && password === "1234") {
      await AsyncStorage.setItem("usuario", usuario);
      setLogueado(true); // 🔥 clave
    } else {
      alert("Datos incorrectos");
    }
  };

  return (
    <View style={{ marginTop: 50, padding: 20 }}>
      <Text style={{ fontSize: 20 }}>Login</Text>

      <TextInput
        placeholder="Usuario"
        value={usuario}
        onChangeText={setUsuario}
        style={{ borderWidth: 1, marginVertical: 10, padding: 10 }}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, marginVertical: 10, padding: 10 }}
      />

      <Button title="Entrar" onPress={login} />
    </View>
  );
}