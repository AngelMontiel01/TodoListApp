import { useState, useEffect } from "react";
import { View, Text, TextInput, Button, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function HomeScreen({ navigation, setLogueado }) {
  const [texto, setTexto] = useState("");
  const [lista, setLista] = useState([]);

  const guardarDatos = async (nuevaLista) => {
    try {
      await AsyncStorage.setItem("tareas", JSON.stringify(nuevaLista));
    } catch (e) {
      console.log("Error guardando", e);
    }
  };

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const datos = await AsyncStorage.getItem("tareas");

        if (datos !== null) {
          setLista(JSON.parse(datos));
        }
      } catch (e) {
        console.log("Error cargando", e);
      }
    };

    cargarDatos();
  }, []);

  const agregar = () => {
    if (texto.trim() === "") return;

    const nuevaLista = [
      ...lista,
      { id: Date.now().toString(), texto, completado: false },
    ];

    setLista(nuevaLista);
    guardarDatos(nuevaLista);
    setTexto("");
  };

  const toggle = (index) => {
    const nuevaLista = lista.map((item, i) => {
      if (i === index) {
        return { ...item, completado: !item.completado };
      }
      return item;
    });

    setLista(nuevaLista);
    guardarDatos(nuevaLista);
  };

  const eliminar = (index) => {
    const nuevaLista = lista.filter((_, i) => i !== index);
    setLista(nuevaLista);
    guardarDatos(nuevaLista);
  };

  const logout = async () => {
    await AsyncStorage.removeItem("usuario");
    setLogueado(false); // 🔥 clave
  };

  return (
    <View style={{ marginTop: 50, padding: 20 }}>
      <Text style={{ fontSize: 20 }}>Lista de tareas</Text>

      <TextInput
        placeholder="Escribe tarea"
        value={texto}
        onChangeText={setTexto}
        style={{ borderWidth: 1, marginVertical: 10, padding: 10 }}
      />

      <Button title="Agregar" onPress={agregar} />

      {lista.map((item, index) => (
        <View
          key={item.id}
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 10,
            padding: 10,
            backgroundColor: item.completado ? "#e0e0e0" : "#fff",
            borderRadius: 5,
          }}
        >
          <TouchableOpacity onPress={() => toggle(index)}>
            <Text>
              {item.completado ? "✔️" : "⬜"} {item.texto}
            </Text>
          </TouchableOpacity>

          <Button title="X" onPress={() => eliminar(index)} />
        </View>
      ))}

      <View style={{ marginTop: 20 }}>
        <Button title="Ir a detalle" onPress={() => navigation.navigate("Detail")} />
      </View>

      <View style={{ marginTop: 10 }}>
        <Button title="Cerrar sesión" color="red" onPress={logout} />
      </View>
    </View>
  );
}