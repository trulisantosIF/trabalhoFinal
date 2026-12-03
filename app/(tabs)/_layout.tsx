import { auth } from "@/FirebaseConfig";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, Tabs } from "expo-router";
import { getAuth } from "firebase/auth";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function CustomHeader() {
  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <View>
          <Text style={styles.title}>Bio App</Text>
          <Text style={styles.subtitle}>Bem vindo(a), Estudante!</Text>
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => auth.signOut()}
          activeOpacity={0.7}
        >
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default function TabsLayout() {
  getAuth().onAuthStateChanged((user) => {
    if (!user) router.replace("/");
  });

  return (
    
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#2ada45ff",
        header: () => <CustomHeader />,
      }}
    >

      <Tabs.Screen
        name="home"
        options={{
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? "paw-sharp" : "paw-outline"}
              color={color}
              size={24}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="about"
        options={{
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? "book-sharp" : "book-outline"}
              color={color}
              size={24}
            />
          ),
        }}
      />

      <Tabs.Screen name="not-found" options={{}} />

      <Tabs.Screen
        name="save"
        options={{
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? "school-sharp" : "school-outline"}
              color={color}
              size={24}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#244722",
  },
  headerContainer: {
    backgroundColor: "#244722",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#93E3B3",
    fontSize: 13,
    marginTop: 2,
  },
  logoutButton: {
    borderWidth: 1.5,
    borderColor: "#6E8B1E",
    borderRadius: 24,
    paddingHorizontal: 22,
    paddingVertical: 8,
    backgroundColor: "transparent",
  },
  logoutText: {
    color: "#E8EFE8",
    fontSize: 15,
    fontWeight: "500",
  },
});