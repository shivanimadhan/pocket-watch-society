"use client";

import { useState, useEffect } from "react"
import { getMood } from "@/lib/mood"

export function Status() {
    const [now, setNow] = useState<Date | null>(null);
    useEffect(() => {
        setTimeout(() => { setNow(new Date()); }, 0);
        const id = setInterval(() => { setNow(new Date()); }, 1000);
        return () => clearInterval(id);
    }, []);
    const mood = getMood();
    return now ? <div>
                    <div className="flex items-baseline gap-2"> 
                        <h4 className="text-brass">DATE:</h4> <p className="lowercase"> { now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) }</p>
                    </div>
                    <div className="flex items-baseline gap-2"> 
                        <h4 className="text-brass">TIME:</h4> <p className="lowercase"> { now.toLocaleTimeString("en-US")}</p>
                    </div>
                    <div className="flex items-baseline gap-2"> 
                        <h4 className="text-brass">MOOD:</h4> <p className="lowercase"> { mood }</p>
                    </div>
                </div>
                : null;
}