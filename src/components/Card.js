import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function Card({ id, name, image, species, obtained, rarityColor }) {

    return (
        <Pressable
            style={[styles.carte, { borderColor: obtained ? rarityColor : "#4b5557" }]}
            onPress={() => router.push(`/character/${id}`)}
        >
        <View style={styles.carte}>
            <View style={styles.imageConteneur}>
                <Image source={{ uri: image}} style={[styles.image, !obtained && styles.imageGrisee]} />
                {!obtained && <View pointerEvents="none" style={styles.filtreGris} />}
            </View>
            <Text style={[styles.numero, !obtained && styles.texteGrise]}>#{id}</Text>
            <Text style={[styles.nom, !obtained && styles.texteGrise]}>{name}</Text>
            <Text style={[styles.espece, !obtained && styles.texteGrise]}>{species}</Text>
        </View>
        </Pressable>
    );
}
// <TextBlanc text={species}/> utilisation potentielle du component

const styles = StyleSheet.create({
    carte: {
        flex: 1, // les 2 cartes d'une ligne se partagent la largeur
        alignItems: "center",
        backgroundColor: "#1c2e33",
        borderRadius: 16,
        padding: 12,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: "transparent",
    },
    image: {
        width: 100,
        height: 100,
    },
    imageConteneur: {
        width: 100,
        height: 100,
        marginBottom: 8,
    },
    imageGrisee: {
        opacity: 0.45,
    },
    filtreGris: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(120, 120, 120, 0.3)",
        borderRadius: 8,
    },
    texteGrise: {
        color: "#858b8c",
    },
    numero: {
        color: "#cccccc",
        fontSize: 13,
    },
    nom: {
        fontSize: 17,
        color: "#00D9C0",
        fontWeight: "bold",
    },
    espece: {
        fontSize: 13,
        color: "#cccccc",
        marginBottom: 8,
    },
});
