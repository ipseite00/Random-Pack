import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import TextBlanc from "./TextBlanc";

export default function Card({ id, name, image, species, obtained, unObtained }) {

    return (
        <Pressable
            style={[styles.carte, obtained && styles.carteObtenue]}
            onPress={() => router.push(`/character/${id}`)}
        >
        <View style={styles.carte}>
            <Image source={{ uri: image}} style={styles.image} />
            <Text style={styles.numero}>#{id}</Text>
            <Text style={styles.nom}>{name}</Text>
            <Text style={styles.espece}>{species}</Text>
        </View>
            <Pressable style={styles.bouton} onPress={unObtained}>
                <Text style={styles.boutonTexte}>
                    {obtained ? "Obtenu" : "Non Obtenu"}
                </Text>
            </Pressable>
        </Pressable>
    );
}
// <TextBlanc text={species}/> utilisation potentielle du component

const styles = StyleSheet.create({
    carte: {
        flex: 1, // les 2 cartes d'une ligne se partagent la largeur
        alignItems: "center",
        backgroundColor: "#1b302d",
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
    numero: {
        color: "#cccccc",
        fontSize: 13,
    },
    nom: {
        fontSize: 17,
        color: "#97ce4c",
        fontWeight: "bold",
    },
    espece: {
        fontSize: 13,
        color: "#cccccc",
        marginBottom: 8,
    },
    carteObtenue: {
        borderColor: "#F59F00",
        backgroundColor: "#FFF9DB",
    },
    bouton: {
        backgroundColor: "#97ce4c",
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 14,
    },
    boutonTexte: {
        color: "white",
        fontWeight: "bold",
        fontSize: 13,
    },
});