
import { View, Text, FlatList, Image, StyleSheet, ScrollView } from "react-native";
import { useState } from "react";
import { Pressable } from "react-native";
import { LayoutAnimation } from "react-native";

// Rajouter des boosters si necessaire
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



export default function ouverture() {
  const [saison1, setSaison1] = useState(true);
  const [saison2, setSaison2] = useState(false);

  function ouvrirSaison1() {
    LayoutAnimation.configureNext(
      LayoutAnimation.Presets.easeInEaseOut
    );
    setSaison1(!saison1);
  }

  function ouvrirSaison2() {
    LayoutAnimation.configureNext(
      LayoutAnimation.Presets.easeInEaseOut
    );
    setSaison2(!saison2);
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contenu}
    >
      <Text style={styles.titre}>Choisis ton booster</Text>

      {/* SAISON 1 */}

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
            <View style={styles.booster}>
              <Image source={item.image} style={styles.image} />
              <Text>{item.nom}</Text>
            </View>
          )}
        />
      </View>

      {/* SAISON 2 */}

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
            <View style={styles.booster}>
              <Image source={item.image} style={styles.image} />
              <Text>{item.nom}</Text>
            </View>
          )}
        />
      </View>

    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    //padding: 20,
    flex: 1,
  },

  titre: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },

  liste: { //gap entre les differents boosters
    gap: 15,
  },

  booster: {
    alignItems: "center",
  },

  image: {
    width: 160,
    height: 380,
    resizeMode: "contain",
  },

  contenu: {
    padding: 20,
    paddingBottom: 40,
  },

  entete: {
    backgroundColor: "#e5e5e5",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    marginTop: 15,
  },
});
