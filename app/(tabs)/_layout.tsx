import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Text, View } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: "black" },
        headerTitleAlign: "center",
        headerTintColor: "white",
        headerTitle: () => (
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text
              style={{
                color: "#E50914",
                fontSize: 28,
                fontWeight: "900",
                letterSpacing: 2,
                transform: [{ skewX: "-8deg" }],
                marginRight: 2,
                textShadowColor: "black",
                textShadowOffset: { width: 1, height: 1 },
                textShadowRadius: 4,
              }}
            >
              NET
            </Text>
            <Text
              style={{
                color: "#E50914",
                fontSize: 24,
                fontWeight: "900",
                letterSpacing: 2,
                transform: [{ skewX: "-8deg" }],
                marginTop: 3,
              }}
            >
              FLIX
            </Text>
          </View>
        ),
        tabBarStyle: { backgroundColor: "black" },
        tabBarActiveTintColor: "red",
        tabBarInactiveTintColor: "gray",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="favorites"
        options={{
          title: "Favorites",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
