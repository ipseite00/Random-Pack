import {StyleSheet,View} from "react-native";

export default function FondCarte({width = "100%", children }) {
    return(
        <View style={[styles.FondCarte, { width }]}>
            {children}
        </View>
    )
}

const styles = StyleSheet.create({
    FondCarte: {
        backgroundColor: "#1b302d",
        borderRadius: 15,
        padding: 20,
        marginTop: 30,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#97ce4c",
    },
});