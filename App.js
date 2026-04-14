import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import DetailScreen from "./screens/DetailScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  const [cargando, setCargando] = useState(true);
  const [logueado, setLogueado] = useState(false);

  useEffect(() => {
    const verificarSesion = async () => {
      const user = await AsyncStorage.getItem("usuario");

      if (user) {
        setLogueado(true);
      }

      setCargando(false);
    };

    verificarSesion();
  }, []);

  if (cargando) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {logueado ? (
          <>
            <Stack.Screen name="Home">
              {(props) => (
                <HomeScreen {...props} setLogueado={setLogueado} />
              )}
            </Stack.Screen>

            <Stack.Screen name="Detail" component={DetailScreen} />
          </>
        ) : (
          <Stack.Screen name="Login">
            {(props) => (
              <LoginScreen {...props} setLogueado={setLogueado} />
            )}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}