import {Palette} from "@/app/lib/PaletteManager";

export interface Swatch {
    id: string;
    hex: string;
    rgb: {
        r: number;
        g: number;
        b: number;
    };
    hcl: {
        h: number; //Hue
        c: number; //Chroma
        l: number; //Lightness
    };

    // --- Metadata  ---
    origin: string;
    isLocked: boolean; // To prevent replacement during regeneration

    // ---Accessibility  ---
    // Pre-calculated for high-performance UI rendering
    accessibility: {
        labelColor: string;
    };

}



//Default to export just the active palette
export interface paletteExportType  {
    active: boolean;
    format: string;
}

export type PaletteProps = {
    palette: Palette;
    onAddSwatch: (props: AddSwatchProps) => void; 
    onRemoveSwatch: (props: RemoveSwatchProps) => void; 
}

export type SwatchCardProps = {
    swatch: Swatch;
    onRemoveSwatch: (props: RemoveSwatchProps) => void;
}


export interface SwatchButtonProps {
    className?: string;
    slotIndex: number;
    onClick: () => void;
}

export interface AddSwatchCardProps {
    index: number;
    onAddSwatch: (props: AddSwatchProps) => void;
}

export interface AddSwatchProps {
    index: number;
    addToHistory?: boolean;
    history?: Palette[];
}

export interface RemoveSwatchProps {
    id: string,
    addToHistory?: boolean;
}

export interface ColorWheelProps{
    onColorSelect: (props: ColorSelectProps) => void;
}

export interface ColorSelectProps {
    hex: string;
    hsv: [number, number, number];
}