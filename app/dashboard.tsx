import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";

export default function Dashboard() {
  const router = useRouter();
  const { email } = useLocalSearchParams();

  useEffect(() => {
    if (!email) router.replace("/login");
  }, [email]);

  const goProfile = () => router.push({ pathname: "/profile", params: { email } });
  const logout = () => router.replace("/login");

  return (
    <ImageBackground source={require("./bg.jpg")} style={styles.container} resizeMode="cover">
      <View style={styles.overlay} />
      <View style={styles.card}>
        <Text style={styles.title}>DASHBOARD</Text>
        <Text style={styles.welcome}>Welcome {email}</Text>
        <TouchableOpacity style={styles.btn} onPress={goProfile}>
          <Text style={styles.btnText}>Go to Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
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
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    marginBottom: 10,
  },
  welcome: {
    color: "white",
    marginBottom: 20,
  },
  btn: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 20,
    width: "100%",
    alignItems: "center",
    marginBottom: 10,
  },
  btnText: {
    fontWeight: "bold",
  },
  logoutBtn: {
    marginTop: 10,
  },
  logoutText: {
    color: "white",
  },
});