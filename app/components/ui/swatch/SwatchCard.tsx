"use client"
import { SwatchCardProps } from "@/app/lib/types";
import {X } from 'lucide-react';
import { useState } from "react";


export default function SwatchCard({swatch, onRemoveSwatch}: SwatchCardProps) {

    const [show, setShow] = useState<boolean>(false);


    return (
        <div className="relative 
                        rounded-full
                        px-10 py-40 border-2
                        items-center
                        justify-center
                        shadow-lg 
                        transition-transform
                        hover:scale-110"
                        onMouseEnter={() => setShow(true)}
                        onMouseLeave={() => setShow(false)}
                        style={{
                            backgroundColor: swatch.hex,
                            borderColor: swatch.hex, 
                            zIndex: 50 
                        }}
                        >
        <div className="absolute bottom-2 left-3 flex flex-col items-center"
             style={{
                     zIndex: 60,
                     opacity: show ? 50 :0, 
                     padding: show ? 15 : 0,
                     width: show ? 50 : 0,                     
            }}  
            >
            <div className="flex text-gray-400 hover:text-white drop-shadow-md"
                 style={{
                     zIndex: 60,
                     opacity: show ? 50 :0, 
                     padding: show ? 15 : 0,
                     width: show ? 50 : 0,                     
            }} 
            >
                <X size={15} onClick={() => onRemoveSwatch({id: swatch.id})}/>
            </div>
            <div className="flex text-sm text-gray-400 hover:text-white hover:text-shadow-black">
                <p>{swatch.hex}</p>
            </div>
        </div>
                        
        </div>
    )
}