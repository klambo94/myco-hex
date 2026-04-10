"use client"
import { AddSwatchCardProps } from "@/app/lib/types";
import { CirclePlus } from "lucide-react";
import { useState } from "react";


export default function AddSwatchCard({index, onAddSwatch}: AddSwatchCardProps) {
    const [show, setShow] = useState<boolean>(false);


    return (
       <div 
            className={`flex z-50 items-center
                      justify-center transition-all
                      duration-300 ease-in-out rounded-full
                      border-2 border-gray-400 bg-gray-200
                      `}
            
            // Initial State: Invisible but interactive
            style={{ opacity: show ? 50 :0, 
                     padding: show ? 15 : 0,
                     width: show ? 50 : 0,
            
                     
            }} 
            onMouseEnter={() => setShow(true)}
            onMouseLeave={() => setShow(false)}
            onClick={() => onAddSwatch({index:index})}
        >
           <div className="flex items-center justify-center transition-opacity duration-300">
                <CirclePlus size={30} className="text-gray-400 drop-shadow-md" />
           </div>

           {show && (
               <div className="inset-0 rounded-full bg-blue-500/10 blur-sm"></div>
           )}
        </div>       
    )
}

