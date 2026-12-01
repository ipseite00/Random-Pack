import { Tabs } from "expo-router";

export default function Onglet() {
    return (
        <Tabs>
            <Tabs.Screen
                name="boosters"
                options={{ title: "Boosters" }}
            />
            <Tabs.Screen
                name="index"
                options={{ title: "Collection" }}
            />
            <Tabs.Screen
                name="profil"
                options={{ title: "Profil" }}
            />
            <Tabs.Screen
                name="ouverture"
                options={{ title: "Ouverture" }}
            />
        </Tabs>
    )
}