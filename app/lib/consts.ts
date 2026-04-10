import {Swatch, paletteExportType} from "./types";
import {Palette} from "@/app/lib/PaletteManager";


export const sessionStorageInfo = {
    historicPaletteId: 'palettes_history',
    activePaletteId: 'palette_active',
}

export const localStorageInfo = {
    favoritePalettesId: 'palettes_favorite',
}

export const ColorOrigin = {
    random: "random",
    picked: "picked",
    manual: "manual",
    generated: "generated",
}

export const AcaLabelColor = {
    white: 'white',
    black: 'black',
}

export const createSwatch = (hex: string,
                             rgb: [number, number, number],
                             hcl: [number, number, number],
                             origin: string,
                             isLocked = false,
                             labelColor: string ): Swatch => ({
    id: crypto.randomUUID(),
    hex: hex,
    hcl: {
        h: hcl[0],
        c: hcl[1],
        l: hcl[2],
    },
    rgb: {
        r: rgb[0],
        g: rgb[1],
        b: rgb[2]
    },
    origin: origin,
    isLocked: isLocked,
    accessibility: {
        labelColor: labelColor
    }
});

export const createPalette = (swatches: Swatch[], versionNum: number, name?: string): Palette => ({
    id: crypto.randomUUID(),
    name:!name ? `Palette #${Date.now().toString()}` : name,
    swatches: swatches,
    createdAt: Date.now(),
    version: versionNum,
})

export const createPaletteExportType = (active: boolean = true,
                                        format: string = 'json'): paletteExportType => ({
    active: active,
    format: format,
})