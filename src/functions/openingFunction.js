
// tire une page entre 1 et max
export function RandomPage(max) {
    return(
        Math.floor(Math.random() * max) + 1
    )
}

// calcul le vrai id du perso
export function CalculId(page, index) {
    return(
        (page - 1) * 20 + index
    )
}

// tirage d'un perso aléatoire selon le nombre de page
export async function RandomCharacter(totalPages = 42) {
    const page = RandomPage(totalPages);
    const res = await fetch(`https://rickandmortyapi.com/api/character?page=${page}`);
    const data = await res.json();

    // * data.results.length pour la dernière page qui n'a pas 20 id
    const index = Math.floor(Math.random() * data.results.length);
    return data.results[index];
}

// tire une rareté aléatoire
export function RandomRarity() {

    const rarity = ["L", "UR", "UR", "SR", "SR", "SR", "SR", "R", "R", "R", "R", "R", "R", "R", "R",
        "UC", "UC", "UC", "UC", "UC", "UC", "UC", "UC", "UC", "UC", "UC", "UC", "UC", "UC", "UC", "UC",
        "C", "C", "C", "C", "C", "C", "C", "C", "C", "C", "C", "C", "C", "C", "C", "C",
        "C", "C", "C", "C", "C", "C", "C", "C", "C", "C", "C", "C", "C", "C", "C", "C"];
    const randomRarity = Math.floor(Math.random() * rarity.length);
    return rarity[randomRarity];
}