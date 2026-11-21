import { useState, useEffect } from "react";
import { FlatList, StyleSheet, Text, View, ActivityIndicator } from "react-native";
import Card from "../../components/Card";
import Title from "../../components/Title";

const API = "https://rickandmortyapi.com/api/character";

export default function Collection() {
    const [characters, setCharacters] = useState(null);

    async function charger() {
        const reponse = await fetch(API);
        const data = await reponse.json();
        setCharacters(data.results);
    }

    useEffect(() => {
        charger();
    }, []);

    if (characters == null) {
        return (
            <View style={styles.loading}>
                <ActivityIndicator />
            </View>
        );
    }

    return (
        <FlatList
            data={characters}
            keyExtractor={(item) => String(item.id)}
            numColumns={2}
            columnWrapperStyle={styles.ligne}
            contentContainerStyle={styles.liste}
            ListHeaderComponent={
                <View style={styles.entete}>
                    <Title text="COLLECTION"/>
                    <Text style={styles.compteur}>{characters.length} personnages (Page 1)</Text>
                </View>
            }
            ListEmptyComponent={
                <Text style={styles.vide}>Aucun personnage trouvé.</Text>
            }
            renderItem={({ item }) => (
                <Card
                    id={item.id}
                    name={item.name}
                    species={item.species}
                    image={item.image}
                />
            )}
        />
    );
}

const styles = StyleSheet.create({
    loading: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    liste: {
        padding: 12,
        //backgroundColor: "#0d1b1e",
        backgroundColor: "#ffffff",
    },
    ligne: {
        gap: 12,
    },
    entete: {
        marginBottom: 12,
        gap: 8,
    },
    titre: {
        fontSize: 28,
        fontWeight: "bold",
    },
    compteur: {
        fontSize: 16,
        color: "#666",
    },
    vide: {
        textAlign: "center",
        color: "#666",
        marginTop: 40,
    },
});