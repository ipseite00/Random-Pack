
import { useState, useEffect } from "react";
import { FlatList, StyleSheet, Text, View, ActivityIndicator, Pressable } from "react-native";
import Card from "../../components/Card";
import Title from "../../components/Title";
import SubTitle from "../../components/SubTitle";

const API = "https://rickandmortyapi.com/api/character";

export default function Collection() {
    const [characters, setCharacters] = useState(null);
    const [obtenu, setObtenu] = useState([]);
    const [justeObtenu, setJusteObtenu] = useState(false);

    async function charger() {
        let tousLesPersonnages = []; 
        let page = 1; 
        let nombreDePages = 1; 

        while (page <= nombreDePages) { 

            const reponse = await fetch(`${API}?page=${page}`);
            const data = await reponse.json();
            tousLesPersonnages = [...tousLesPersonnages, ...data.results]; 
            nombreDePages = data.info.pages; 
            page = page + 1; 
        }

        setCharacters(tousLesPersonnages); 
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

    function obtenir(id) {
        if (obtenu.includes(id)) {
            setObtenu(obtenu.filter((n) => n !== id));
        } else {
            setObtenu([...obtenu, id]);
        }
    }

    const visibles = justeObtenu
        ? characters.filter((p) => obtenu.includes(p.id))
        : characters;

    return (
        <FlatList
            data={visibles}
            keyExtractor={(item) => String(item.id)}
            numColumns={2}
            columnWrapperStyle={styles.ligne}
            contentContainerStyle={styles.liste}
            ListHeaderComponent={
                <View style={styles.entete}>
                    <Title text="COLLECTION"/>
                    <SubTitle text={`${characters.length} personnages`} />
                    <Pressable
                        style={styles.bouton}
                        onPress={() => setJusteObtenu(!justeObtenu)}
                    >
                        <Text style={styles.boutonTexte}>
                            {justeObtenu ? "Voir tout" : "Mes personnages"}
                        </Text>
                    </Pressable>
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
                    obtained={obtenu.includes(item.id)}
                    unObtained={() => obtenir(item.id)}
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
        backgroundColor: "#0d1b1e",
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
    bouton: {
        alignSelf: "flex-start",
        backgroundColor: "#3B5BDB",
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
    },
    boutonTexte: {
        color: "white",
        fontWeight: "bold",
    },
});