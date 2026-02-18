import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Movie = {
  id: number;
  title: string;
  image: string;
  description?: string;
};

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const router = useRouter();

  const loadFavorites = async () => {
    const json = await AsyncStorage.getItem("favorites");
    setFavorites(json ? JSON.parse(json) : []);
  };

  useFocusEffect(useCallback(() => { loadFavorites(); }, []));

  const removeOne = async (id: number) => {
    const newFav = favorites.filter((m) => m.id !== id);
    setFavorites(newFav);
    await AsyncStorage.setItem("favorites", JSON.stringify(newFav));
  };

  const clearAll = async () => {
    setFavorites([]);
    await AsyncStorage.removeItem("favorites");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Favorites</Text>
        {favorites.length > 0 && (
          <TouchableOpacity onPress={clearAll}>
            <Text style={styles.clearAll}>ลบทั้งหมด</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{
          paddingBottom: 40,
          backgroundColor: "black",
          flexGrow: 1,
        }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            activeOpacity={0.8}
            onPress={() =>
              router.push({
                pathname: "/movie/[id]",
                params: { id: item.id },
              })
            }
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.title}</Text>

            <TouchableOpacity
              onPress={(e) => {
                e.stopPropagation();
                removeOne(item.id);
              }}
            >
              <Ionicons name="trash" size={22} color="red" />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={{ color: "gray", marginTop: 40, textAlign: "center" }}>
            ยังไม่มีรายการโปรด
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "black", padding: 16 },
  header: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  title: { color: "white", fontSize: 22, fontWeight: "bold" },
  clearAll: { color: "red" },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  image: { width: 60, height: 90, borderRadius: 6, marginRight: 12 },
  name: { color: "white", flex: 1 },
});
