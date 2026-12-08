
import { useRouter } from "expo-router";
import { useState } from "react";
import { FlatList, Image, LayoutAnimation, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const BOOSTERS_S1 = [
  { id: "1", nom: "Pack1", image: require("../../../assets/images/UI/BoosterS1_1.png") },
  { id: "2", nom: "Pack2", image: require("../../../assets/images/UI/BoosterS1_2.png") },
  { id: "3", nom: "Pack3", image: require("../../../assets/images/UI/BoosterS1_3.png") },
];

const BOOSTERS_S2 = [
  { id: "1", nom: "Pack1", image: require("../../../assets/images/UI/BoosterS2_1.png") },
  { id: "2", nom: "Pack2", image: require("../../../assets/images/UI/BoosterS2_2.png") },
  { id: "3", nom: "Pack3", image: require("../../../assets/images/UI/BoosterS2_3.png") },
];

export default function Boosters() {
  const [saison1, setSaison1] = useState(true);
  const [saison2, setSaison2] = useState(false);

  const router = useRouter();

  function ouvrirSaison1() {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setSaison1(!saison1);
  }

  function ouvrirSaison2() {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setSaison2(!saison2);
  }

  function ouvrirBooster(item, saison) {
    router.push({
      pathname: "/ouverture",
      params: {
        nom: item.nom,
        saison: saison,
      },
    });
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contenu}
    >
      <Text style={styles.titre}>Choisis ton booster</Text>

      <Pressable
        style={styles.entete}
        onPress={ouvrirSaison1}
      >
        <Text style={styles.titre}>
          Saison 1 {saison1 ? "▲" : "▼"}
        </Text>
      </Pressable>

      <View style={{
        overflow: "hidden",
        height: saison1 ? undefined : 0
      }}>
        <FlatList
          data={BOOSTERS_S1}
          horizontal={true}
          removeClippedSubviews={false}
          showsHorizontalScrollIndicator={true}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.liste}
          renderItem={({ item }) => (
            <Pressable
              style={styles.booster}
              onPress={() => ouvrirBooster(item, "Saison 1")}
            >
              <Image source={item.image} style={styles.image} />
              <Text style={styles.nomPack}>{item.nom}</Text>
            </Pressable>
          )}
        />
      </View>

      <Pressable
        style={styles.entete}
        onPress={ouvrirSaison2}
      >
        <Text style={styles.titre}>
          Saison 2 {saison2 ? "▲" : "▼"}
        </Text>
      </Pressable>

      <View style={{
        overflow: "hidden",
        height: saison2 ? undefined : 0
      }}>
        <FlatList
          data={BOOSTERS_S2}
          horizontal={true}
          removeClippedSubviews={false}
          showsHorizontalScrollIndicator={true}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.liste}
          renderItem={({ item }) => (
            <Pressable
              style={styles.booster}
              onPress={() => ouvrirBooster(item, "Saison 2")}
            >
              <Image source={item.image} style={styles.image} />
              <Text style={styles.nomPack}>{item.nom}</Text>
            </Pressable>
          )}
        />
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d1b1e",
  },

  titre: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#ffffff",
  },

  liste: {
    gap: 15,
  },

  booster: {
    alignItems: "center",
    backgroundColor: "#1c2e33",
    borderRadius: 12,
    padding: 8,
  },

  nomPack: {
    color: "#ffffff",
    fontWeight: "bold",
  },

  image: {
    width: 160,
    height: 380,
    resizeMode: "contain",
  },

  contenu: {
    padding: 20,
    paddingBottom: 40,
    paddingTop: 65,
    backgroundColor: "#0d1b1e",
  },

  entete: {
    backgroundColor: "#1c2e33",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    marginTop: 15,
  },
});
