"use client"
import { Swatch, PaletteProps } from "@/app/lib/types";
import SwatchCard from "../swatch/SwatchCard";
import AddSwatchCard from "../swatch/AddSwatchCard";

export default function PaletteCard({palette, onAddSwatch, onRemoveSwatch }: PaletteProps) {


    if (!palette) {
        console.error("CRITICAL: Palette is null/undefined");
        return <div className="text-red-600 p-4">Error: No active palette loaded.</div>;
    }

    const colorsArray = Array.isArray(palette?.swatches) ? palette.swatches as Swatch[]: [];

    console.log("Colors Array: ", colorsArray)
    // Safely check if the palette and colors exist before mapping
    if (!palette || !colorsArray || colorsArray.length === 0) {
        
        console.log("PaletteCard --- Palette: ", palette);
        console.log("PaletteCard --- Colors:", palette.swatches as Swatch[]);
        return <div>No colors available.</div>;
    }

    return (
        

        //TODO: The SwatchCard needs a re-render when clicking on add new palette. 
        // It saves to the sessionStorage fine, just need to update the ui
        //Also --- we need to add a limit. I want to say 7 palettes is enough.
        <div className="flex flex-row p-10 items-center justify-center ">
            
            {colorsArray.map((color, index) => ( 
                
                <div key={color.id} className="flex ">
                    {index++ ===0 && (<AddSwatchCard index={index - 1} onAddSwatch={onAddSwatch} />)}
                    <SwatchCard swatch={color} onRemoveSwatch={onRemoveSwatch}/>
                    <AddSwatchCard index={index - 1} onAddSwatch={onAddSwatch}/>
                </div>
            ))}
            
       
        </div>
    )

}