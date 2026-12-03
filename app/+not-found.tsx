import { Link, Stack } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen
        options={{
          title: "Página não encontrada!",
          headerStyle: { backgroundColor: "#1C3F1E" },
          headerTintColor: "#FFFFFF",
          headerTitleAlign: "center",
          headerTitleStyle: {
            fontWeight: "bold",
            fontSize: 22,
          },
          headerShadowVisible: false,
        }}
      />

      <View style={styles.screen}>
        <Image
          source={require("../assets/images/fundoNotFound.png")}
          style={styles.backgroundLeaves}
          resizeMode="cover"
        />

        <View style={styles.card}>
          <Text style={styles.message}>
            Parece que você se{"\n"}perdeu...
          </Text>

          <View style={styles.button}>
            <Link href="/" style={styles.buttonLink}>
              Voltar para{"\n"}Página Inicial
            </Link>
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FCFBF7",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  backgroundLeaves: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
    
  },
  card: {
    width: "92%",
    maxWidth: 340,
    backgroundColor: "#FAF9F5",
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: "#FF4D4D",
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: "center",
    shadowColor: "#FF2A2A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 14,
  },
  message: {
    fontSize: 24,
    lineHeight: 34,
    color: "#111111",
    textAlign: "center",
    marginBottom: 24,
  },
  button: {
    width: "90%",
    backgroundColor: "#1C3F1E",
    borderRadius: 26,
    overflow: "hidden",
  },
  buttonLink: {
    width: "100%",
    paddingVertical: 14,
    paddingHorizontal: 20,
    color: "#FFFFFF",
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "bold",
    textAlign: "center",
    textDecorationLine: "underline",
  },
});