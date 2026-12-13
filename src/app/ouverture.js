
import { useState, useEffect, useRef } from "react";
import { View, Text, Image, Pressable, ScrollView, ActivityIndicator, Animated, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { RandomCharacter, RandomRarity } from "../functions/openingFunction";
import { useCollection } from "../functions/collectionFunction";

// Images des boosters
const BOOSTERS = {
  "Saison 1": {
    Pack1: require("../../assets/images/UI/BoosterS1_1.png"),
    Pack2: require("../../assets/images/UI/BoosterS1_2.png"),
    Pack3: require("../../assets/images/UI/BoosterS1_3.png"),
  },
  "Saison 2": {
    Pack1: require("../../assets/images/UI/BoosterS2_1.png"),
    Pack2: require("../../assets/images/UI/BoosterS2_2.png"),
    Pack3: require("../../assets/images/UI/BoosterS2_3.png"),
  },
};

// Couleurs et noms des raretés
const RARETES = {
  C: { nom: "Commune", couleur: "#8b999b" },
  UC: { nom: "Peu commune", couleur: "#5ec96c" },
  R: { nom: "Rare", couleur: "#4b9cf5" },
  SR: { nom: "Super rare", couleur: "#b46cff" },
  UR: { nom: "Ultra rare", couleur: "#ff9d30" },
  L: { nom: "Légendaire", couleur: "#ffe45c" },
};

export default function Ouverture() {
  const { ajouterCarte } = useCollection();
  const router = useRouter();
  const { nom, saison } = useLocalSearchParams(); //sert a savoir quel booster est ouvert et quelle saison
                                                  //pour ensuite afficher la bonne image et tirer les bonnes cartes
  const imageBooster = BOOSTERS[saison]?.[nom] || BOOSTERS["Saison 1"].Pack1; //choisir image
  // ? : si la saison existe, cherche le pack. Sinon, renvoie undefined
  // || : si undefined, renvoie l'image par défaut ici booster saison 1 pack 1

  const [etape, setEtape] = useState("choix"); //Savoir ce qu'on doit afficher à l'écran
  const [cartes, setCartes] = useState([]); //Contient les cartes tirées
  const [position, setPosition] = useState(0);//Contient la position de la carte affichée
  const [erreur, setErreur] = useState("");//Contient le message d'erreur si il y a un problème lors du tirage des cartes

  // Animation d'apparition des cartes
  const apparition = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (etape === "cartes") {
      apparition.setValue(0);

      Animated.spring(apparition, {
        toValue: 1,
        friction: 7,
        tension: 65,
        useNativeDriver: true,
      }).start();
    }
  }, [etape, position]);

  // Tirage des 5 cartes
  async function ouvrirBooster() {
    setEtape("chargement");
    setErreur("");

    try {
      let nouvellesCartes = [];

      for (let i = 0; i < 5; i++) {
        const personnage = await RandomCharacter();
        const rarete = RandomRarity();

        nouvellesCartes.push({ personnage: personnage, rarete: rarete });
        ajouterCarte(personnage.id, rarete);
      }

      // Chargement des images avant de montrer les cartes
      for (let i = 0; i < nouvellesCartes.length; i++) {
        await Image.prefetch(nouvellesCartes[i].personnage.image).catch(() => false);
      }

      setCartes(nouvellesCartes);
      setPosition(0);
      setEtape("cartes");

    } catch (e) {
      setErreur("Erreur lors de l'ouverture du booster.");
      setEtape("choix");
    }
  }

  // Affiche la carte suivante
  function carteSuivante() {
    if (position < cartes.length - 1) {
      setPosition(position + 1);
    } else {
      setEtape("fin");
    }
  }

  // Revenir au booster fermé
  function recommencer() {
    setCartes([]);
    setPosition(0);
    setEtape("choix");
  }

  const carte = cartes[position];
  const infoRarete = carte ? RARETES[carte.rarete] : null;

  // Style de l'animation
  const animationCarte = {
    opacity: apparition,
    transform: [
      {
        translateY: apparition.interpolate({
          inputRange: [0, 1],
          outputRange: [35, 0],
        }),
      },
      {
        scale: apparition.interpolate({
          inputRange: [0, 1],
          outputRange: [0.85, 1],
        }),
      },
    ],
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contenu}>

      <Pressable onPress={() => router.back()}>
        <Text style={styles.retour}>← Retour aux boosters</Text>
      </Pressable>

      <Text style={styles.titre}>OUVERTURE</Text>

        
    {/* PLUSIEURS STYLES POUR UNE SEULE PAGE */}
      {/* BOOSTER FERMÉ */}
      {etape === "choix" && ( //si l'étape est "choix", ALORS afficher... 
        <View style={styles.centre}>
          <Text style={styles.sousTitre}>{saison} — {nom}</Text>
          <Image source={imageBooster} style={styles.booster} resizeMode="contain" />

          {erreur !== "" && <Text style={styles.erreur}>{erreur}</Text>}

          <Pressable style={styles.bouton} onPress={ouvrirBooster}>
            <Text style={styles.texteBouton}>Ouvrir le booster</Text>
          </Pressable>
        </View>
      )}

      {/* CHARGEMENT */}
      {etape === "chargement" && (
        <View style={styles.centre}>
          <Image source={imageBooster} style={styles.booster} resizeMode="contain" />
          <ActivityIndicator size="large" color="#8efc57" />
          <Text style={styles.sousTitre}>Préparation des cartes...</Text>
        </View>
      )}

      {/* AFFICHAGE DES CARTES */}
      {etape === "cartes" && carte && (
        <View style={styles.centre}>
          <Text style={styles.compteur}>Carte {position + 1} / {cartes.length}</Text>

          <Animated.View style={[styles.carte, animationCarte, { borderColor: infoRarete.couleur }]}>
            <Text style={[styles.rarete, { color: infoRarete.couleur }]}>
              {carte.rarete} — {infoRarete.nom}
            </Text>

            <Image source={{ uri: carte.personnage.image }} style={styles.personnage} resizeMode="contain" />
            <Text style={styles.nomPersonnage}>{carte.personnage.name}</Text>
            <Text style={styles.espece}>{carte.personnage.species}</Text>
          </Animated.View>

          <Pressable style={styles.bouton} onPress={carteSuivante}>
            <Text style={styles.texteBouton}>
              {position === cartes.length - 1 ? "Voir le récapitulatif" : "Carte suivante →"}
            </Text>
          </Pressable>
        </View>
      )}

      {/* RÉCAPITULATIF */}
      {etape === "fin" && (
        <View style={styles.centre}>
          <Text style={styles.sousTitre}>Tu as obtenu {cartes.length} cartes !</Text>

          {cartes.map((item, index) => (
            <View key={index} style={styles.ligneCarte}>
              <Image source={{ uri: item.personnage.image }} style={styles.miniImage} />

              <View style={{ flex: 1 }}>
                <Text style={styles.nomRecap}>{item.personnage.name}</Text>
                <Text style={{ color: RARETES[item.rarete].couleur }}>
                  {item.rarete} — {RARETES[item.rarete].nom}
                </Text>
              </View>
            </View>
          ))}

          <Pressable style={styles.bouton} onPress={recommencer}>
            <Text style={styles.texteBouton}>Ouvrir un autre booster</Text>
          </Pressable>

          <Pressable onPress={() => router.back()}>
            <Text style={styles.retour}>Retour à la boutique</Text>
          </Pressable>
        </View>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d1b1e",
  },

  contenu: {
    padding: 20,
    paddingBottom: 50,
    flexGrow: 1,
  },

  retour: {
    color: "#b5d5d9",
    fontSize: 15,
    marginBottom: 20,
  },

  titre: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  centre: {
    alignItems: "center",
    gap: 20,
  },

  sousTitre: {
    color: "white",
    fontSize: 18,
    textAlign: "center",
  },

  booster: {
    width: 210,
    height: 330,
  },

  bouton: {
    backgroundColor: "#8efc57",
    borderRadius: 14,
    paddingVertical: 15,
    paddingHorizontal: 28,
    alignItems: "center",
    marginTop: 10,
  },

  texteBouton: {
    color: "#102014",
    fontWeight: "bold",
    fontSize: 16,
  },

  erreur: {
    color: "#ff7777",
    textAlign: "center",
  },

  compteur: {
    color: "#b5d5d9",
    fontSize: 17,
  },

  carte: {
    backgroundColor: "#14292d",
    borderWidth: 3,
    borderRadius: 20,
    width: "100%",
    maxWidth: 340,
    padding: 20,
    alignItems: "center",
    gap: 14,
  },

  rarete: {
    fontWeight: "bold",
    fontSize: 18,
  },

  personnage: {
    width: 210,
    height: 210,
  },

  nomPersonnage: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },

  espece: {
    color: "#a9c1c5",
    fontSize: 15,
  },

  ligneCarte: {
    width: "100%",
    backgroundColor: "#14292d",
    padding: 12,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },

  miniImage: {
    width: 65,
    height: 65,
    borderRadius: 8,
  },

  nomRecap: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
});
