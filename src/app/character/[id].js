
import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function FichePersonnage() {
    const { id } = useLocalSearchParams();
    const [characters, setCharacters] = useState(null);

    async function charger() {
        const reponse = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
        const data = await reponse.json();
        setCharacters(data);
    }

    useEffect(() => {
        charger();
    }, [id]);

    if (characters == null) {
        return (
            <View style={styles.loading}>
                <ActivityIndicator size="large" color="#00D9C0" />
            </View>
        );
    }

    return (
        <View style={styles.container}>

            <Stack.Screen options={{ title: characters.name }} />

            <View style={styles.card}>
                <Image source={{ uri: characters.image }} style={styles.image} resizeMode="cover"/>
                <Text style={styles.nom}>{characters.name}</Text>
                <Text style={styles.species}>{characters.species}</Text>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#1c2e33",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },

    loading: {
        flex: 1,
        backgroundColor: "#1c2e33",
        justifyContent: "center",
        alignItems: "center",
    },

    card: {
        width: "100%",
        maxWidth: 450,
        backgroundColor: "#1c2e33",
        borderRadius: 35,
        padding: 30,
        alignItems: "center",
        justifyContent: "center",
        minHeight: 550,
    },

    image: {
        width: 300,
        height: 300,
        marginTop: 5,
        marginBottom: 10,
    },

    nom: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#00D9C0",
        textAlign: "center",
        marginBottom: 5,
    },

    species: {
        fontSize: 25,
        color: "#CCCCCC",
    },

});
