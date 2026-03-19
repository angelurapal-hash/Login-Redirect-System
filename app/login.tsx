import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
} from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    router.replace({
      pathname: "/dashboard",
      params: { email },
    });
  };

  return (
    <ImageBackground
      source={require("./bg.jpg")}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.overlay} />
      <View style={styles.card}>
        <TextInput
          placeholder="Email"
          placeholderTextColor="#555"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor="#555"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
          <Text style={styles.loginText}>LOGIN</Text>
        </TouchableOpacity>
        <Text style={styles.forgot}>Forgot your password?</Text>
        <Text style={styles.welcome}>WELCOME</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  card: {
    width: "90%",
    maxWidth: 400,
    padding: 25,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
  },
  input: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.85)",
    padding: 12,
    borderRadius: 20,
    marginBottom: 10,
  },
  loginBtn: {
    backgroundColor: "white",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
    marginTop: 10,
  },
  loginText: {
    fontWeight: "bold",
  },
  forgot: {
    marginTop: 10,
    fontSize: 12,
    color: "white",
  },
  welcome: {
    marginTop: 30,
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
  },
});