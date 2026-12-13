import { createContext, useContext, useState } from "react";

const CollectionContext = createContext(null);

const ORDRE_RARETES = ["C","UC","R","SR","UR","L"];

export function AffichageRarete({ ecran }) {
    const [cartesObtenues, setCartesObtenues] = useState({});

    function ajouterCarte(id, rarete) {
        setCartesObtenues((cartesActuelles) => {
            const rareteActuelle = cartesActuelles[id];

            if (rareteActuelle && ORDRE_RARETES.indexOf(rareteActuelle) >= ORDRE_RARETES.indexOf(rarete)) {
                return cartesActuelles;
            }

            return { ...cartesActuelles, [id]: rarete };
        });
    }

    return (
        <CollectionContext.Provider value={{cartesObtenues, ajouterCarte}}>
            {ecran}
        </CollectionContext.Provider>
    );
}

export function useCollection() {
    return useContext(CollectionContext);
}
