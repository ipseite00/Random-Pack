import { Stack } from "expo-router";
import { AffichageRarete } from "../functions/collectionFunction";

export default function RootLayout() {
    return (
        <AffichageRarete ecran={
            <Stack>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="character/[id]" />
            </Stack>
        } />
    );
}
