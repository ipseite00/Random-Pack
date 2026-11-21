import { View, Text, StyleSheet } from "react-native";

export default function Opening() {
    return (
        <View style={styles.container}>
            <Text>Ouvre ton booster ici</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
});