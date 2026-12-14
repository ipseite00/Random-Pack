import * as ImagePicker from "expo-image-picker";
import { useEffect, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import FondCarte from "../../components/FondCarte";
import SubTitle from "../../components/SubTitle";
import TextBlanc from "../../components/TextBlanc";
import Title from "../../components/Title";
import { useCollection } from "../../functions/collectionFunction";

const API = "https://rickandmortyapi.com/api/character";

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
  const { cartesObtenues } = useCollection();
  const [cartesTotal, setCartesTotal] = useState(826);

  async function chargerTotal() {
    try {
      const reponse = await fetch(API);
      const data = await reponse.json();
      setCartesTotal(data.info.count);
    } catch (error) {
      console.log("Erreur API :", error);
    }
  }

  useEffect(() => {
    chargerTotal();
  }, []);

  const cartesPossedes = Object.keys(cartesObtenues).length;
  const pourcentage = (cartesPossedes / cartesTotal) * 100;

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
    <ScrollView style={styles.container} contentContainerStyle={styles.contenu}>

      <Title text="MON PROFIL"/>
      <SubTitle text="Voyageur dimensionnel de niveau 1"/>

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

      <FondCarte width={"100%"}>
        <Text style={styles.titreCarte}>🃏 MA COLLECTION</Text>

        <Text style={styles.nombre}>
          {cartesPossedes} / {cartesTotal}
        </Text>

        <View style={styles.barreFond}>
          <View style={[styles.barreProgression, { width: `${pourcentage}%` }]} />
        </View>

        <TextBlanc text={`Il te manque ${cartesTotal - cartesPossedes} cartes !`} />
      </FondCarte>

      <View style={styles.carteCitation}>
        <Text style={styles.titreCitation}>💬 CITATION DU JOUR</Text>
        <Text style={styles.citations}>{citation}</Text>
      </View>

      <Text style={styles.footer}>WUBBA LUBBA DUB DUB !</Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
  flex: 1,
  backgroundColor: "#0d1b1e",
},

contenu: {
  alignItems: "center",
  paddingTop: 60,
  paddingHorizontal: 20,
  paddingBottom: 50,
},

  cadreExterieur: {
    width: 190,
    height: 190,
    borderRadius: 100,
    borderWidth: 7,
    borderColor: "#00D9C0",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0d1b1e",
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
    color: "#00D9C0",
    textAlign: "center",
    marginTop: 10,
  },

  label: {
    color: "#00D9C0",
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
    borderBottomColor: "#00D9C0",
    minWidth: 180,
    textAlign: "center",
    padding: 5,
  },

  titreCarte: {
    color: "#00D9C0",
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
    height: 10,
    backgroundColor: "#031653",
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
    color: "#088327",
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

// IL me manque encore de rajouter en "avatar décoration" l'image du portail de Rick et Morty.