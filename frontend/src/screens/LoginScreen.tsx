import { useEffect, useState } from "react";
import { View, TextInput, Button } from "react-native";
import { api } from "../services/api";
import { useNavigation } from "@react-navigation/native";
import * as SecureStore from "expo-secure-store";

export default function LoginScreen() {
  const navigation = useNavigation<any>();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      // 1️⃣ Borrar token viejo
      await SecureStore.deleteItemAsync("token");

      // 2️⃣ Login
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      console.log("LOGIN RESPONSE:", response.data);

      const token = response.data.access_token;

      // 3️⃣ Guardar token
      await SecureStore.setItemAsync("token", token);

      console.log("TOKEN SAVED:", token);

      // 4️⃣ Navegar
      navigation.replace("Home");
    } catch (error: any) {
      console.log("LOGIN FULL ERROR:", error);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Email"
        onChangeText={setEmail}
        autoCapitalize="none"
        style={{ borderWidth: 1, marginBottom: 10 }}
      />
      <TextInput
        placeholder="Password"
        secureTextEntry
        onChangeText={setPassword}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}
