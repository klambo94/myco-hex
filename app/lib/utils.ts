import {createPalette, createSwatch, AcaLabelColor, ColorOrigin} from "./consts";
import chroma, { Color } from "chroma-js";
import {Palette} from "@/app/lib/PaletteManager";


export function randomInteger(max:number) {
    return Math.floor(Math.random() * (max + 1));
}
/**
 * Generates a color within a specific set of bounds
 * @param hueRange - A range of Hues (e.g., [0, 30] for Reds/Oranges). Default: [0, 360]
 * @param chromaRange - How "vibrant" the color should be. Default: [30, 70]
 * @param lightnessRange - The brightness constraint. Default:[40, 60]
 */
export function randomHCLColorWithinRange(  hueRange: [number, number] = [0, 360],
                                            chromaRange: [number, number] = [30, 70],
                                            lightnessRange: [number, number] = [40, 60] // The "Safety" zone
): Color {
    const h = Math.random() * (hueRange[1] - hueRange[0]) + hueRange[0];
    const c = Math.random() * (chromaRange[1] - chromaRange[0]) + chromaRange[0];
    const l = Math.random() * (lightnessRange[1] - lightnessRange[0]) + lightnessRange[0];

    return chroma.hcl(h, c, l);
}

export function generateRandomPalette() {
    const swatches = generateRandomSwatches();

    return createPalette(swatches, 1);
}

export function generateRandomSwatches() {
    const baseColor = randomHCLColorWithinRange();
    const darkColor1 = baseColor.shade(.75);
    const darkColor2 = baseColor.shade(.25);
    const lightColor1 = baseColor.tint(.25);
    const lightColor2 = baseColor.shade(.75);

    return [

        createSwatch(darkColor1.hex(), darkColor1.rgb(), darkColor1.hcl(), ColorOrigin.random, false, AcaLabelColor.white),
        createSwatch(darkColor2.hex(), darkColor2.rgb(), darkColor2.hcl(), ColorOrigin.random, false, AcaLabelColor.white),
        createSwatch(baseColor.hex(), baseColor.rgb(), baseColor.hcl(), ColorOrigin.random, false, AcaLabelColor.white),
        createSwatch(lightColor1.hex(), lightColor1.rgb(), lightColor1.hcl(), ColorOrigin.random, false, AcaLabelColor.black),
        createSwatch(lightColor2.hex(), lightColor2.rgb(), lightColor2.hcl(), ColorOrigin.random, false, AcaLabelColor.black),
    ];
}

export function determineLabelColor(color: Color): string {
    const whiteContrastRatio = chroma.contrast(color.name(), AcaLabelColor.white);
    const blackContrastRatio = chroma.contrast(color.name(), AcaLabelColor.black);

    return whiteContrastRatio > blackContrastRatio ? AcaLabelColor.white : AcaLabelColor.black;
}


export function generateUniversalExport(palettes: Palette[]): string {
    let parts: string[] = [];

    for(let i = 0; i < palettes.length; i++) {
        const palette = palettes[i];
        if(i > 0){
            parts.push("")
            parts.push("")
        }
        parts.push("-----------------------------------------------")
        parts.push(`---------- Palette: ${palette.name}  ----------`);
        parts.push(`---------- Generated: ${new Date(palette.createdAt).toLocaleString()}  ----------`);
        parts.push("-----------------------------------------------")

        const colors = palette.swatches.map(s => chroma(s.hex));

        parts = buildParts(palette, parts, colors);
    }

    return parts.join("\n");

}




export function buildParts(palette: Palette, parts: string[], colors: Color[]) {
    parts.push("########## CSS Variables ##########")

    const root = `:root {`
        + `${colors.map((c: chroma.Color, j: number) => `  --palette-${palette.name}-${j + 1}: ${c.hex().toString()};`).join('\n')};`;
    parts.push(root);

    parts.push('')
    parts.push('')

    parts.push("########## Tailwind CSS ##########")
    for(let j = 0; j < colors.length; j++) {
        const c = colors[j];
        parts.push(`--colors${palette.name}-${j * 100}: oclch(${c.oklch});`)
    }

    parts.push('')
    parts.push('')

    parts.push("########## Plain Values ##########")
    parts.push("########## Hex Values ##########")
    for(let j = 0; j < colors.length; j++) {
        const c = colors[j];
        parts.push(`${c.hex.toString()}`);
    }

    parts.push('')
    parts.push('')

    parts.push("########## Oklch Values ##########")
    for(let j = 0; j < colors.length; j++) {
        const c = colors[j];
        parts.push(`${c.oklch.toString()}`);
    }

    parts.push('')
    parts.push('')

    parts.push("########## RGB Values ##########")
    for(let j = 0; j < colors.length; j++) {
        const c = colors[j];
        parts.push(`${c.rgb.toString()}`);
    }

    parts.push('')
    parts.push('')

    parts.push("########## RGBa Values ##########")
    for(let j = 0; j < colors.length; j++) {
        const c = colors[j];
        parts.push(`${c.rgba.toString()}`);
    }

    parts.push('')
    parts.push('')

    parts.push("########## hsl Values ##########")
    for(let j = 0; j < colors.length; j++) {
        const c = colors[j];
        parts.push(`${c.hsl.toString()}`);
    }

    return parts;
}
