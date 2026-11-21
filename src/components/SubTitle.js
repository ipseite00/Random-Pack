import { StyleSheet, Text } from "react-native";

export default function SubTitle({ text }) {
    return(
        <Text style={styles.SubTitle}>{text}</Text>
    )
}

const styles = StyleSheet.create({
    SubTitle: {
        fontSize: 13,
        color: "#ffffff",
        letterSpacing: 4,
        marginBottom: 30,
    },
});