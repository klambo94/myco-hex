"use client";

import {usePalette} from "@/app/context/PaletteContext";
import {generateRandomPalette, generateRandomSwatches} from "@/app/lib/utils";

export default function ColorControlPanel() {
    const { generate, undo, saveToFavorites } = usePalette();

    return (
        <div className="flex gap-2 flex-row justify-center ">
            <button className="rounded-xl p-4 border bg-purple-700 border-purple-700 text-white hover:scale-110"
                    onClick={() => generate(generateRandomSwatches())}>Randomize</button>
            <button className="rounded-xl p-4 border bg-purple-700 border-purple-700 text-white hover:scale-110"
                    onClick={undo}>Undo</button>
            <button className="rounded-xl p-4 border bg-purple-700 border-purple-700 text-white hover:scale-110"
                    onClick={saveToFavorites}>Save Favorite</button>
        </div>
    );
}