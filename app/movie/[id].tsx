import { movies } from "@/data/movies";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams, useNavigation } from "expo-router";
import React, { useEffect } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function MovieDetail() {
  const { id } = useLocalSearchParams();
  const navigation = useNavigation();
  const movie = movies.find((m) => m.id === Number(id));

  const [favorites, setFavorites] = React.useState<any[]>([]);

  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, []);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    const json = await AsyncStorage.getItem("favorites");
    if (json) setFavorites(JSON.parse(json));
  };

  const saveFavorites = async (list: any[]) => {
    setFavorites(list);
    await AsyncStorage.setItem("favorites", JSON.stringify(list));
  };

  const isFavorite = (movieId: number) => {
    return favorites.some((m) => m.id === movieId);
  };

  const toggleFav = () => {
    if (!movie) return;

    if (isFavorite(movie.id)) {
      const next = favorites.filter((m) => m.id !== movie.id);
      saveFavorites(next);
    } else {
      const next = [...favorites, movie];
      saveFavorites(next);
    }
  };

  if (!movie) return null;

  return (
    <View style={styles.root}>

      <Pressable style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color="white" />
      </Pressable>

      <Pressable style={styles.heartBtn} onPress={toggleFav}>
        <Ionicons
          name={isFavorite(movie.id) ? "heart" : "heart-outline"}
          size={24}
          color={isFavorite(movie.id) ? "red" : "white"}
        />
      </Pressable>

      <ScrollView contentContainerStyle={styles.container}>
        <Image
          source={{ uri: movie.image }}
          style={styles.image}
          resizeMode="cover"
        />

        <Text style={styles.title}>{movie.title}</Text>
        <Text style={styles.desc}>{movie.description}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "black",
  },
  container: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: "black",
  },
  image: {
    width: "100%",
    height: 260,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: "#111",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    marginBottom: 8,
  },
  desc: {
    fontSize: 16,
    color: "#ccc",
    lineHeight: 22,
  },

  backBtn: {
    position: "absolute",
    top: 40,
    left: 16,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 8,
    borderRadius: 20,
  },
  heartBtn: {
    position: "absolute",
    top: 40,
    right: 16,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 8,
    borderRadius: 20,
  },
});
