import { StyleSheet, Text } from "react-native";

export default function Title({ text }) {
    return(
        <Text style={styles.title}>{text}</Text>
    )
}

const styles = StyleSheet.create({
    title: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#00D9C0",
        marginBottom: 5,
    },
});