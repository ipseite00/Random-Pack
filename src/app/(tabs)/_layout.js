import { Tabs } from "expo-router";

export default function Onglet() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#0d1b1e",
          borderTopColor: "#00D9C0",
        },
        tabBarActiveTintColor: "#00D9C0",
        tabBarInactiveTintColor: "#888888",
      }}
    >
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
        options={{
          title: "Ouverture",
          href: null,
        }}
      />
    </Tabs>
  );
}