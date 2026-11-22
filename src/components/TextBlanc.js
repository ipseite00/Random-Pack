import { StyleSheet, Text } from "react-native";

export default function TextBlanc({ text }) {
    return(
        <Text style={styles.textBlanc}>{text}</Text>
    )
}

const styles = StyleSheet.create({
    textBlanc: {
        color: "#cccccc",
        marginTop: 12,
    },
});