import MovieCard from "@/components/MovieCard";
import { movies } from "@/data/movies";
import { FlatList, Image, ScrollView, StyleSheet, Text } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <Image
        source={require("../../assets/images/banner.webp")}
        style={styles.banner}
        resizeMode="cover"
      />

      <Text style={styles.heading}>Trending Now</Text>

      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <MovieCard movie={item} />}
        numColumns={3}
        columnWrapperStyle={styles.row}
        scrollEnabled={false}
        contentContainerStyle={styles.listContent}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
  banner: {
    width: "100%",
    height: 220,
    backgroundColor: "black",
  },
  heading: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    margin: 16,
  },
  row: {
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  listContent: {
    paddingBottom: 40,
    backgroundColor: "black",
  },
});
