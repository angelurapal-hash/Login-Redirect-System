import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function Profile() {
  const router = useRouter();
  const { email } = useLocalSearchParams();

  return (
    <ImageBackground source={require("./bg.jpg")} style={styles.container} resizeMode="cover">
      <View style={styles.overlay} />
      <View style={styles.card}>
        <Text style={styles.title}>PROFILE</Text>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Email</Text>
          <Text>{email}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Status</Text>
          <Text>Logged In</Text>
        </View>

        <TouchableOpacity style={styles.btn} onPress={() => router.back()}>
          <Text style={styles.btnText}>Back to Dashboard</Text>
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
    marginBottom: 20,
  },
  infoBox: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.85)",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  label: {
    fontWeight: "bold",
  },
  btn: {
    marginTop: 15,
    backgroundColor: "white",
    padding: 12,
    borderRadius: 20,
    width: "100%",
    alignItems: "center",
  },
  btnText: {
    fontWeight: "bold",
  },
});