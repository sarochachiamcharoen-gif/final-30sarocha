import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Movie = {
  id: number;
  title: string;
  image: string;
  description: string;
};

export default function MovieCard({ movie }: { movie: Movie }) {
  const router = useRouter();

  const saveFavorite = async () => {
    try {
      const json = await AsyncStorage.getItem("favorites");
      const favorites: Movie[] = json ? JSON.parse(json) : [];

      const exists = favorites.find((m) => m.id === movie.id);
      if (exists) {
        Alert.alert("แจ้งเตือน", "เพิ่มเรื่องนี้แล้ว ❤️");
        return;
      }

      favorites.push(movie);
      await AsyncStorage.setItem("favorites", JSON.stringify(favorites));
      Alert.alert("สำเร็จ", "เพิ่มรายการโปรดแล้ว ❤️");
    } catch (e) {
      Alert.alert("ผิดพลาด", "บันทึกไม่สำเร็จ");
    }
  };

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() =>
        router.push({
          pathname: "/movie/[id]",
          params: { id: movie.id },
        })
      }
    >
      <Image
        source={{ uri: movie.image }}
        style={styles.image}
        defaultSource={require("../assets/images/icon.png")}
        onError={(e) => console.log("โหลดรูปไม่ได้", e.nativeEvent.error)}
      />

      <View style={styles.row}>
        <Text style={styles.title} numberOfLines={1}>
          {movie.title}
        </Text>

        <TouchableOpacity
          onPress={(e) => {
            e.stopPropagation();
            saveFavorite();
          }}
        >
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 120,
    marginBottom: 12,
  },
  image: {
    width: 120,
    height: 180,
    borderRadius: 8,
    backgroundColor: "#111",
  },
  title: {
    color: "white",
    fontSize: 12,
    flex: 1,
    marginRight: 6,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
});
