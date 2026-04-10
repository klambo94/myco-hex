import {Swatch} from "@/app/lib/types";
import {localStorageInfo, sessionStorageInfo} from "@/app/lib/consts";

export interface Palette {
    id: string;
    name: string;
    swatches: Swatch[]
    version: number;    // Incremental number for the session history
    createdAt: number;
}


class PaletteManager {
    //Session Storage Structure
    private sessionStack: Palette[] = [];
    private currentPointer: number = 0;
    private favoritePalettes: Palette[] = [];


    constructor(initialPalette: Palette, initialFavorites: Palette[]) {
        this.sessionStack = [initialPalette];
        this.currentPointer = 0;
        this.favoritePalettes = initialFavorites;
    }

    /**
     * TRIGGER: User clicks "Generate" or "Randomize"
     * Action: Create a new palette in the session stack
     */
    public createPalette(swatches: Swatch[], name?: string) {
        const nextVersion = (this.sessionStack[this.currentPointer]?.version || 0) + 1;
        const newPalette: Palette = {
            id: crypto.randomUUID(),
            name:!name ? `Palette #${Date.now().toString()}` : name,
            swatches: swatches,
            createdAt: Date.now(),
            version: nextVersion

        }
        // Truncate redo history and add new
        this.sessionStack = this.sessionStack.slice(0, this.currentPointer + 1);
        this.sessionStack.push(newPalette);
        this.currentPointer = this.sessionStack.length - 1;

        this.saveToSessionStorage();
    }

    public saveActivePalette(activePalette: Palette) {
        this.sessionStack.push(activePalette);
        this.currentPointer = this.sessionStack.length - 1;
        this.saveToSessionStorage();
    }

    private saveToSessionStorage() {
        try {
            const currentPalette = this.sessionStack[this.currentPointer];
            if (!currentPalette) {
                console.error("Current palette was not found");
                return;
            }

            const json = JSON.parse(JSON.stringify(currentPalette));
            sessionStorage.setItem(sessionStorageInfo.activePaletteId, JSON.stringify(json));

        } catch(e) {
            console.error("Unable to set active palette to SessionStorage.", e);
        }
    }

    public undo() {
        //If we are at 0, or there is nothing in the stack, we return maybe send a message
        if(this.currentPointer === 0 || this.sessionStack.length === 0) return;

        //If we are undoing, then we need to decrement the pointer, save active palette
        this.currentPointer--;
        this.saveToSessionStorage();
    }

    public redo() {
        //If we are at the end, we return maybe send a message
        if(this.currentPointer === this.sessionStack.length - 1) return;
        //If we are redoing, increment pointer, save active palette;

        this.currentPointer++;
        this.saveToSessionStorage();
    }

    public saveToFavorites() {
        try {
            const currentPalette = this.sessionStack[this.currentPointer];
            if (!currentPalette) {
                console.error("Current palette was not found");
                return;
            }

            if(typeof localStorage === "undefined" || typeof window === "undefined") return;

            const existingFavsJson = localStorage.getItem(localStorageInfo.favoritePalettesId);
            const favorites =  existingFavsJson ? JSON.parse(existingFavsJson) as Palette[] : [];
            const index = favorites.findIndex(fav => fav.id === currentPalette.id);

            if (index !== -1) {
                // If found, replace the old version with the new one (Update)
                favorites[index] = currentPalette;
            } else {
                // If not found, add it to the array (Append)
                favorites.push(currentPalette);
            }

            // Save the updated list back to LocalStorage
            localStorage.setItem(localStorageInfo.favoritePalettesId, JSON.stringify(favorites));

            console.log("Favorite saved successfully!");
        } catch(e) {
            console.error("Unable to save current palette to favorites", e);
        }
    }

    public getStack() {
        return this.sessionStack;
    }

    public getCurrentPointer() {
        return this.currentPointer;
    }

    public getFavorites() {
        return this.favoritePalettes;
    }
}
export default PaletteManager;