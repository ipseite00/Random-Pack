
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import Card from "../../components/Card";
import SubTitle from "../../components/SubTitle";
import Title from "../../components/Title";
import { useCollection } from "../../functions/collectionFunction";

const RARETES = {
    C: "#8b999b",
    UC: "#5ec96c",
    R: "#4b9cf5",
    SR: "#b46cff",
    UR: "#ff9d30",
    L: "#ffe45c",
};

const API = "https://rickandmortyapi.com/api/character";

const OPTIONS_TRI = [
    { key: "id-asc", label: "N° ↑" },
    { key: "id-desc", label: "N° ↓" },
    { key: "nom-asc", label: "A → Z" },
    { key: "nom-desc", label: "Z → A" },
];

export default function Collection() {
    const [characters, setCharacters] = useState(null);
    const { cartesObtenues } = useCollection();
    const [justeObtenu, setJusteObtenu] = useState(false);
    const [tri, setTri] = useState("id-asc");
    const [erreur, setErreur] = useState(false);

    async function charger() {
        try {
            setErreur(false);
            setCharacters(null);

            let tousLesPersonnages = [];
            let page = 1;
            let continuer = true;

            while (continuer) {
                const reponse = await fetch(`${API}?page=${page}`);

                if (!reponse.ok) {
                    throw new Error("Erreur serveur : " + reponse.status);
                }

                const data = await reponse.json();

                tousLesPersonnages = [...tousLesPersonnages, ...data.results];

                if (data.info.next === null) {
                    continuer = false;
                } else {
                    page = page + 1;
                }
            }

            setCharacters(tousLesPersonnages);

        } catch (error) {
            console.log("Erreur API :", error);
            setErreur(true);
        }
    }

    useEffect(() => {
        charger();
    }, []);

    if (erreur) {
        return (
            <View style={styles.loading}>
                <Text style={{ color: "white" }}>
                    Impossible de charger les personnages.
                </Text>

                <Pressable onPress={charger} style={styles.bouton}>
                    <Text style={styles.boutonTexte}>Réessayer</Text>
                </Pressable>
            </View>
        );
    }

    if (characters === null) {
        return (
            <View style={styles.loading}>
                <ActivityIndicator size="large" color="#00D9C0" />
                <Text style={{ color: "white" }}>
                    Chargement des personnages...
                </Text>
            </View>
        );
    }

    const filtres = justeObtenu
        ? characters.filter((p) => cartesObtenues[p.id])
        : characters;

    const visibles = [...filtres];

    if (tri === "id-desc") {
        visibles.sort((a, b) => b.id - a.id);
    } else if (tri === "nom-asc") {
        visibles.sort((a, b) => {
            if (a.name.toLowerCase() < b.name.toLowerCase()) return -1;
            if (a.name.toLowerCase() > b.name.toLowerCase()) return 1;
            return 0;
        });
    } else if (tri === "nom-desc") {
        visibles.sort((a, b) => {
            if (a.name.toLowerCase() < b.name.toLowerCase()) return 1;
            if (a.name.toLowerCase() > b.name.toLowerCase()) return -1;
            return 0;
        });
    }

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
                    <SubTitle text={`${Object.keys(cartesObtenues).length} / ${characters.length} cartes obtenues`} />

                    <Pressable
                        style={styles.bouton}
                        onPress={() => setJusteObtenu(!justeObtenu)}
                    >
                        <Text style={styles.boutonTexte}>
                            {justeObtenu ? "Voir tout" : "Mes personnages"}
                        </Text>
                    </Pressable>

                    <View style={styles.triLigne}>
                        {OPTIONS_TRI.map((option) => (
                            <Pressable
                                key={option.key}
                                style={[
                                    styles.puce,
                                    tri === option.key && styles.puceActive,
                                ]}
                                onPress={() => setTri(option.key)}
                            >
                                <Text style={styles.puceTexte}>{option.label}</Text>
                            </Pressable>
                        ))}
                    </View>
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
                    obtained={Boolean(cartesObtenues[item.id])}
                    rarityColor={RARETES[cartesObtenues[item.id]]}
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
        backgroundColor: "#0d1b1e",
        gap: 10,
    },

    liste: {
        padding: 12,
        paddingTop: 65,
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
        backgroundColor: "#00D9C0",
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
    },

    boutonTexte: {
        color: "white",
        fontWeight: "bold",
    },

    triLigne: {
        flexDirection: "row",
        gap: 8,
    },

    puce: {
        backgroundColor: "#1c2e33",
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 20,
    },

    puceActive: {
        backgroundColor: "#00D9C0",
    },

    puceTexte: {
        color: "white",
        fontWeight: "bold",
    },
});
