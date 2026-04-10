"use client"

//What the hook returns
import PaletteManager, {Palette} from "@/app/lib/PaletteManager";
import {Swatch} from "@/app/lib/types";
import React, {ReactNode, useContext, useMemo, useState} from "react";
import {localStorageInfo, sessionStorageInfo} from "@/app/lib/consts";
import {generateRandomPalette} from "@/app/lib/utils";

interface PaletteContextType {
    activePalette: Palette;
    saveActivePalette: (activePalette: Palette) => void;
    favoritePalettes: Palette[];
    saveToFavorites: () => void;
    generate: (swatches: Swatch[]) => void;
    undo: () => void;
    redo: () => void;
}


const PaletteContext = React.createContext<PaletteContextType | undefined>(undefined);

export function PaletteProvider({children}: { children: React.ReactNode }) {

    const [activePalette, setActivePalette] = useState<Palette>( () => {
        try {
            console.log("PaletteProvider --- attempting to get active palette from session storage");
            const activeJson = sessionStorage.getItem(sessionStorageInfo.activePaletteId);
            console.log("PaletteProvider --- activeJson: ", activeJson);


            if(activeJson != undefined) {
                try {
                    console.log("PaletteProvider --- JSON is available, returning palette");
                    return JSON.parse(activeJson) as Palette;;
                } catch (e) {
                    console.error("Failed to load Active Palette from session storage", e);
                }
            }
        } catch(e) {
            console.log("Error reading from session storage. Generating a random palette instead.", e);
        }

        //If there is no active palette in SessionStorage,
        //  or an error happened randomly generate a palette
        console.log("PaletteProvider --- Current Palette was empty, generating palette.")

        return generateRandomPalette()
    });

    const[favoritePalettes, setFavoritePalettes] =  useState<Palette[]>( () => {
        try {
            if(typeof localStorage === "undefined" || typeof window === "undefined") return [];

            const activeJson = localStorage.getItem(localStorageInfo.favoritePalettesId);
            console.log("PaletteProvider --- active Json for Favorites: ", activeJson);


            if(activeJson) {
                try {
                    return JSON.parse(activeJson) as Palette[];;
                } catch (e) {
                    console.error("Failed to load Favorite Palette from local storage", e);
                }
            }
        } catch(e) {
            console.log("Error reading from local storage.", e);
        }

        //An error occurred or we don't have a fav stored so return an empty array
        return [];
    });

    const[manager] = useState<PaletteManager>(new PaletteManager(activePalette, favoritePalettes));

   const value = useMemo(() => ({
        activePalette: activePalette,
        saveActivePalette: (activePalette: Palette) => {
            console.log("PaletteProvider --- Setting Active Palette to: ", activePalette);
            manager.saveActivePalette(activePalette)
            setActivePalette(manager.getStack()[manager.getCurrentPointer()])
        },
        favoritePalettes: favoritePalettes,
        saveToFavorites: () => {
            console.log("PaletteProvider --- Saving Active Palette to Favorites", activePalette);
            console.log("PaletteProvider --- Favorites: ", manager.getFavorites());

            manager.saveToFavorites();
            setFavoritePalettes(manager.getFavorites());
        },
        generate: (swatches: Swatch[]) => {
            console.log("PaletteProvider --- Generating new Palette with swatches: ", swatches);
            console.log("PaletteProvider --- Generating new Palette. Current Pointer: [" + manager.getCurrentPointer() + "], Current Stack: {" + manager.getStack() + "}");

            manager.createPalette(swatches);
            console.log("PaletteProvider --- Post Palette Creation. Current Pointer: [" + manager.getCurrentPointer() + "], Current Stack: {" + manager.getStack() + "}");
            setActivePalette(manager.getStack()[manager.getCurrentPointer()]);
        },
        undo: () => {
            console.log("PaletteProvider --- undoing palette. Current Pointer: [" + manager.getCurrentPointer() + "], Current Stack: {" + manager.getStack() + "}");

            manager.undo();
            console.log("PaletteProvider --- after undo. Current Pointer: [" + manager.getCurrentPointer() + "], Current Stack: {" + manager.getStack() + "}");
            setActivePalette(manager.getStack()[manager.getCurrentPointer()]);
        },
        redo: () => {
            console.log("PaletteProvider --- redoing palette. Current Pointer: [" + manager.getCurrentPointer() + "], Current Stack: {" + manager.getStack() + "}");

            manager.redo();
            console.log("PaletteProvider --- After redo. Current Pointer: [" + manager.getCurrentPointer() + "], Current Stack: {" + manager.getStack() + "}");

            setActivePalette(manager.getStack()[manager.getCurrentPointer()]);
        }
    }), [activePalette, favoritePalettes, manager])

    return (
        <PaletteContext.Provider value={value}>
            {children}
        </PaletteContext.Provider>
    );
}

export const usePalette = () => {
    const context = useContext(PaletteContext);
    if (!context) throw new Error("usePalette must be used within PaletteProvider");
    return context;
};