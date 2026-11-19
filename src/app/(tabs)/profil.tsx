import { View, Text, Image, StyleSheet } from "react-native";

export default function Opening() {
    return (
        <View style={styles.container}>
            <Image
                source={require("../../../assets/images/photoprofil/monster_cat.jpg")}
                style={styles.avatar}
            />
            <Text
                style={ styles.pseudo}>Goofy gamer
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 50,
    },
    avatar: {
        width: 200,
        height: 200,
        borderRadius: 100, // borderRadius = width ou height/2 pour un rond
        marginBottom: 30,
    },
    pseudo: {
        fontSize: 24,
        fontWeight: "bold",
    },
});