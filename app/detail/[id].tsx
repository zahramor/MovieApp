import React from "react";
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

// Pastikan path ini benar sesuai struktur folder kamu
import { MOVIE_DATA } from "../(tabs)/index"; 

export default function DetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // Tambahkan pengecekan agar tidak error 'find of undefined'
  const movie = MOVIE_DATA ? MOVIE_DATA.find((m) => m.id === id) : null;

  if (!movie) {
    return (
      <View style={{ flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: 'white' }}>Film tidak ditemukan...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={movie.image} style={styles.backdrop} blurRadius={2} />
      <View style={styles.detailsContainer}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Kembali</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{movie.title}</Text>
        <View style={styles.meta}>
          <Text style={styles.year}>{movie.year}</Text>
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>⭐ {movie.rating}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.playButton}>
          <Text style={styles.playText}>▶ Putar</Text>
        </TouchableOpacity>
        <Text style={styles.synopsisTitle}>Sinopsis</Text>
        <Text style={styles.synopsisText}>{movie.synopsis}</Text>
        <Text style={styles.genreText}>Genre: {movie.genre}</Text>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000", // Background hitam ala Netflix
  },
  backdrop: {
    width: "100%",
    height: 450, // Ukuran poster besar di atas
    resizeMode: "cover",
  },
  detailsContainer: {
    padding: 20,
    backgroundColor: "#000",
    marginTop: -30, // Efek menimpa sedikit ke gambar
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  backButton: {
    marginBottom: 20,
  },
  backText: {
    color: "#E50914", // Merah khas Netflix
    fontSize: 16,
    fontWeight: "bold",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  year: {
    color: "#888",
    marginRight: 15,
    fontSize: 16,
  },
  ratingBadge: {
    backgroundColor: "#333",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 5,
  },
  ratingText: {
    color: "#FFD700", // Warna emas untuk bintang
    fontWeight: "bold",
  },
  playButton: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 5,
    alignItems: "center",
    marginVertical: 10,
  },
  playText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 16,
  },
  synopsisTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
  },
  synopsisText: {
    color: "#ccc",
    lineHeight: 22,
    fontSize: 14,
  },
  genreText: {
    color: "#888",
    marginTop: 20,
    fontSize: 12,
    fontStyle: "italic",
  },
});