import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  FlatList,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";

export const MOVIE_DATA = [
  {
    id: "1",
    title: "SQUID GAME",
    image: require("../../assets/images/film1.jpg"),
    tags: ["Provocative", "Psychological", "Thriller"],
    synopsis:
      "Ratusan pemain yang kekurangan uang menerima undangan aneh untuk bertanding dalam permainan anak-anak...",
    year: "2021",
    rating: "8.0",
    genre: "Thriller",
  },
  {
    id: "2",
    title: "Interstellar",
    image: require("../../assets/images/film2.jpg"),
    synopsis: "Perjalanan antar galaksi untuk menyelamatkan umat manusia...",
    year: "2014",
    rating: "8.7",
    genre: "Sci-Fi",
  },
  {
    id: "3",
    title: "Inception",
    image: require("../../assets/images/film3.jpg"),
    synopsis: "Pencurian dalam mimpi...",
    year: "2010",
    rating: "8.8",
    genre: "Action",
  },
  {
    id: "4",
    title: "The Dark Knight",
    image: require("../../assets/images/film4.jpg"),
    synopsis: "Batman melawan Joker...",
    year: "2008",
    rating: "9.0",
    genre: "Action",
  },
  {
    id: "5",
    title: "The Godfather",
    image: require("../../assets/images/film5.jpg"),
    synopsis: "Kisah keluarga mafia...",
    year: "1972",
    rating: "9.2",
    genre: "Drama",
  },
  {
    id: "6",
    title: "Pulp Fiction",
    image: require("../../assets/images/film6.jpg"),
    synopsis: "Kisah kriminal di LA...",
    year: "1994",
    rating: "8.9",
    genre: "Crime",
  },
  {
    id: "7",
    title: "The Matrix",
    image: require("../../assets/images/film7.jpg"),
    synopsis: "Kenyataan adalah simulasi...",
    year: "1999",
    rating: "8.7",
    genre: "Sci-Fi",
  },
];

const HERO_MOVIE = MOVIE_DATA[0];
const TRENDING = MOVIE_DATA.slice(1, 4);
const POPULAR = MOVIE_DATA.slice(4, 7);

export default function HomeScreen() {
  const router = useRouter();

  const renderSmallCard = ({ item }: { item: any }) => (
    <TouchableOpacity
      onPress={() =>
        router.push({ pathname: "/detail/[id]", params: { id: item.id } })
      }
    >
      <Image source={item.image} style={styles.smallCard} />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar style="light" />

      {/* --- HERO SECTION --- */}
      <ImageBackground source={HERO_MOVIE.image} style={styles.heroImage}>
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>{HERO_MOVIE.title}</Text>
          <Text style={styles.heroTags}>{HERO_MOVIE.tags?.join(" • ")}</Text>

          <View style={styles.heroButtons}>
            <TouchableOpacity style={styles.myListBtn}>
              <Text style={{ color: "#fff" }}>+ My List</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.playBtn}
              onPress={() =>
                router.push({
                  pathname: "/detail/[id]",
                  params: { id: HERO_MOVIE.id },
                })
              }
            >
              <Text style={{ fontWeight: "bold" }}>▶ Play</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.infoBtn}>
              <Text style={{ color: "#fff" }}>i Info</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>

      {/* --- TRENDING SECTION --- */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Trending Now</Text>
        <FlatList
          horizontal
          data={TRENDING}
          renderItem={renderSmallCard}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
        />
      </View>

      {/* --- POPULAR SECTION --- */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular on flickPICK</Text>
        <FlatList
          horizontal
          data={POPULAR}
          renderItem={renderSmallCard}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
        />
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  heroImage: { width: "100%", height: 500, justifyContent: "flex-end" },
  heroOverlay: {
    paddingBottom: 20,
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
    paddingTop: 40,
  },
  heroTitle: {
    color: "#fff",
    fontSize: 40,
    fontWeight: "900",
    letterSpacing: 2,
    textAlign: "center",
  },
  heroTags: { color: "#fff", fontSize: 12, marginVertical: 10 },
  heroButtons: {
    flexDirection: "row",
    alignItems: "center",
    width: "80%",
    justifyContent: "space-between",
  },
  playBtn: {
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 25,
    borderRadius: 3,
  },
  myListBtn: { alignItems: "center" },
  infoBtn: { alignItems: "center" },
  section: { marginTop: 20, paddingLeft: 10 },
  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  smallCard: {
    width: 110,
    height: 160,
    borderRadius: 5,
    marginRight: 10,
    resizeMode: "cover",
  },
});
