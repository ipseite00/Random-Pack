
import { useState } from "react";
import { View, Text, Image, TextInput, Pressable, StyleSheet } from "react-native";
import * as ImagePicker from "expo-image-picker";

// Définition des variables pour le nombre de cartes possédées et le nombre total de cartes (valeurs fictives en attendant les valeurs dynamiques)
const CartesPossedes = 0;
const CartesTotal = 1000;

const citations = [
  "« Wubba Lubba Dub Dub ! » — Rick Sanchez",
  "« Je me suis transformé en cornichon, Morty ! » — Rick Sanchez",
  "« Pour vivre, il faut tout risquer. » — Rick Sanchez"
];

export default function Profil() {
  const [citation] = useState(
    citations[Math.floor(Math.random() * citations.length)]
  );

  const [photo, setPhoto] = useState(null);
  const [nom, setNom] = useState("Goofy gamer");
  async function choisirPhoto() {
    const resultat = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!resultat.canceled) {
      setPhoto(resultat.assets[0].uri);
    }
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titre}>MON PROFIL</Text>
      <Text style={styles.sousTitre}>Voyageur dimensionnel de niveau 1</Text>

      <Pressable onPress={choisirPhoto}>
        <View style={styles.cadreExterieur}>
          <View style={styles.cadreInterieur}>
            {photo ? (
              <Image source={{ uri: photo }} style={styles.photo} />
            ) : (
              <Text style={styles.emoji}>NULL</Text>
            )}
          </View>
        </View>
        <Text style={styles.modifierPhoto}>Modifier ma photo</Text>
      </Pressable>

      <Text style={styles.label}>IDENTIFIANT</Text>

      <TextInput
        style={styles.champ}
        value={nom}
        onChangeText={setNom}
        placeholder="Ton pseudo"
        placeholderTextColor="#888888"
        maxLength={20}
      />

      <View style={styles.carte}>
        <Text style={styles.titreCarte}>🃏 MA COLLECTION</Text>

        <Text style={styles.nombre}>
          {CartesPossedes} / {CartesTotal}
        </Text>

        <View style={styles.barreFond}>
          <View style={styles.barreProgression} />
        </View>

        <Text style={styles.manque}>
          Il te manque {CartesTotal - CartesPossedes} cartes !
        </Text>
      </View>

      <View style={styles.carteCitation}>
        <Text style={styles.titreCitation}>💬 CITATION DU JOUR</Text>
        <Text style={styles.citations}>{citation}</Text>
      </View>

      <Text style={styles.footer}>WUBBA LUBBA DUB DUB !</Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 60,
    paddingHorizontal: 20,
    backgroundColor: "#0d1b1e",
  },

  titre: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#97ce4c",
    marginBottom: 5,
  },

  sousTitre: {
    fontSize: 13,
    color: "#ffffff",
    letterSpacing: 4,
    marginBottom: 30,
  },

  cadreExterieur: {
    width: 190,
    height: 190,
    borderRadius: 100,
    borderWidth: 7,
    borderColor: "#97ce4c",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#173c30",
  },

  cadreInterieur: {
    width: 165,
    height: 165,
    borderRadius: 90,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#203b35",
  },

  photo: {
    width: "100%",
    height: "100%",
  },

  emoji: {
    fontSize: 75,
  },

  modifierPhoto: {
    color: "#97ce4c",
    textAlign: "center",
    marginTop: 10,
  },

  label: {
    color: "#97ce4c",
    marginTop: 25,
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 2,
  },

  champ: {
    marginTop: 8,
    fontSize: 22,
    fontWeight: "bold",
    color: "#ffffff",
    borderBottomWidth: 2,
    borderBottomColor: "#97ce4c",
    minWidth: 180,
    textAlign: "center",
    padding: 5,
  },

  carte: {
    width: "100%",
    backgroundColor: "#1b302d",
    borderRadius: 15,
    padding: 20,
    marginTop: 30,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#97ce4c",
  },

  titreCarte: {
    color: "#97ce4c",
    fontSize: 17,
    fontWeight: "bold",
  },

  nombre: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 15,
  },

  barreFond: {
    width: "100%",
    height: 10,
    backgroundColor: "#354640",
    borderRadius: 10,
    marginTop: 15,
    overflow: "hidden",
  },

  barreProgression: {
    width: "0%",
    height: 10,
    backgroundColor: "#97ce4c",
  },

  manque: {
    color: "#cccccc",
    marginTop: 12,
  },

  carteCitation: {
    width: "100%",
    backgroundColor: "#1b302d",
    borderRadius: 15,
    padding: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#446b45",
  },

  titreCitation: {
    color: "#97ce4c",
    fontWeight: "bold",
    fontSize: 15,
    marginBottom: 12,
  },

  citations: {
    color: "#ffffff",
    fontSize: 15,
    fontStyle: "italic",
    textAlign: "center",
  },

  footer: {
    color: "#97ce4c",
    marginTop: 25,
    fontSize: 12,
    letterSpacing: 3,
    fontWeight: "bold",
  },

});
