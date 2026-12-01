
import { View, Text, FlatList, Image, StyleSheet, ScrollView } from "react-native";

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
  return (
    <ScrollView style={styles.container}
      contentContainerStyle={styles.contenu}
    >

      <Text style={styles.titre}>Choisis ton booster</Text>

      <FlatList
        data={BOOSTERS_S1}
        horizontal={true}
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


      <FlatList
        data={BOOSTERS_S2}
        horizontal={true}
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

});
