import {ActivityIndicator, Image, StyleSheet, Text, View} from "react-native";
import { Stack, useLocalSearchParams } from "expo-router";
import {useEffect, useState} from "react";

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
                <ActivityIndicator />
            </View>);
    }

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ title: characters.name }} />

            <Image source={{ uri: characters.image}} style={styles.image} />
            <Text style={styles.numero}>#{characters.id}</Text>
            <Text style={styles.nom}>{characters.name}</Text>
            <Text style={styles.species}>{characters.species}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        padding: 24,
        backgroundColor: "#fff",
    },
    loading: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    image: {
        width: 200,
        height: 200,
        marginBottom: 16,
    },
    numero: {
        color: "#999",
        fontSize: 16,
        marginBottom: 4,
    },
    nom: {
        fontSize: 32,
        fontWeight: "bold",
        marginBottom: 8,
    },
    species: {
        fontSize: 16,
        color: "#666",
    },
});