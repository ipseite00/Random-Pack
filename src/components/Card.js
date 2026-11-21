import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function Card({ id, name, image, species }) {

    return (
        <View style={styles.carte}>
            <Image source={{ uri: image}} style={styles.image} />
            <Text style={styles.numero}>#{id}</Text>
            <Text style={styles.nom}>{name}</Text>
            <Text style={styles.espece}>{species}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    carte: {
        flex: 1, // les 2 cartes d'une ligne se partagent la largeur
        alignItems: "center",
        backgroundColor: "white",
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
        color: "#999",
        fontSize: 13,
    },
    nom: {
        fontSize: 17,
        fontWeight: "bold",
    },
    espece: {
        fontSize: 13,
        color: "#666",
        marginBottom: 8,
    },
});