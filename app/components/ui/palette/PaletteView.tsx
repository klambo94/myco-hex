"use client"

import chroma, {Color} from "chroma-js";
import {Palette} from "@/app/lib/PaletteManager";
import ColorControlPanel from "@/app/components/ui/color/ColorControlPanel";
import {usePalette} from "@/app/context/PaletteContext";
import {AddSwatchProps, ColorSelectProps, RemoveSwatchProps, Swatch} from "@/app/lib/types";
import {determineLabelColor, generateRandomPalette} from "@/app/lib/utils";
import {ColorOrigin, createPalette, createSwatch} from "@/app/lib/consts";
import PaletteCard from "@/app/components/ui/palette/PaletteCard";
import ColorWheelPanel from "@/app/components/ui/color/ColorWheelPanel";


export function PaletteView() {
    const {activePalette, saveActivePalette} = usePalette()

    const handleAddSwatchToPalette = (props: AddSwatchProps) => {
        const swatches = (activePalette as Palette).swatches;

        if (swatches.length < 10) {

            if (props.index <= 0) {
                const swatch = swatches[0] as Swatch;
                const newColor = chroma({h: swatch.hcl.h, c: swatch.hcl.c, l: swatch.hcl.l}).darken(.25);
                const labelColor = determineLabelColor(newColor);
                const newSwatch = createSwatch(newColor.hex(), newColor.rgb(), newColor.hcl(), ColorOrigin.generated, false, labelColor);
                swatches.unshift(newSwatch);
            } else if (props.index === swatches.length - 1) {
                const swatch = swatches[props.index] as Swatch;
                const newColor = chroma({h: swatch.hcl.h, c: swatch.hcl.c, l: swatch.hcl.l}).brighten(.25);
                const labelColor = determineLabelColor(newColor);

                const newSwatch = createSwatch(newColor.hex(), newColor.rgb(), newColor.hcl(), ColorOrigin.generated, false, labelColor);
                swatches.push(newSwatch);
            } else {
                const currSwatch = swatches[props.index];
                const swatchToBlend = swatches[props.index + 1];
                const newColor = chroma.blend(chroma({h: currSwatch.hcl.h, c: currSwatch.hcl.c, l: currSwatch.hcl.l}),
                    chroma({h: swatchToBlend.hcl.h, c: swatchToBlend.hcl.c, l: swatchToBlend.hcl.l}),
                    'multiply');
                const labelColor = determineLabelColor(newColor);
                const newSwatch = createSwatch(newColor.hex(), newColor.rgb(), newColor.hcl(), ColorOrigin.generated, false, labelColor);
                swatches.splice(props.index, -props.index, newSwatch);
            }

            const newPalette = createPalette(swatches, activePalette.version + 1, activePalette.name);
            saveActivePalette(newPalette);
        }
    }

    const handleRemoveSwatchFromPalette = (props: RemoveSwatchProps) => {
        if (!activePalette) return;
        const newSwatchArr = (activePalette as Palette).swatches.filter(s => s.id !== props.id);
        const newPalette = createPalette(newSwatchArr, activePalette.version + 1, activePalette.name);

        saveActivePalette(newPalette);
    }

    function handleSelectColor(props: ColorSelectProps) {

    }

    return (
        <div className="flex flex-col items-center min-h-screen bg-gray-100 p-8">
            <div className="flex flex-row justify-between items-center mb-4">
                <h1 className="text-3xl text-black font-bold">Palette Generator</h1>
            </div>
            <ColorControlPanel/>
            <div className="flex flex-row">

                {activePalette && (
                    <PaletteCard palette={activePalette as Palette}
                                 onAddSwatch={handleAddSwatchToPalette}
                                 onRemoveSwatch={handleRemoveSwatchFromPalette}/>
                )}

                <ColorWheelPanel onColorSelect={handleSelectColor}/>
            </div>
        </div>
    );
}

