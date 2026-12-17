"use client"

import Link from "next/link"
import { useTimer } from "@/components/timer-provider"
import { formatTime } from "@/lib/time"
import { usePathname } from "next/navigation"

export function MiniTimer() {
    const { status, remaining, overtime, isOvertime } = useTimer();
    const pathname = usePathname();

    if (status === "idle" || pathname === "/timer" ) { return null; }

    return <div>
        <div className="text-2xl flex gap-2 justify-center">
            <h4>TIMER:</h4>
            <div className={`${isOvertime ? "text-destructive" : (status === "focus" ? "text-brass" : "text-brass/40")}`}>
                <Link href="/timer"> {formatTime(isOvertime ? overtime : remaining, isOvertime)} </Link>
            </div>
        </div>
    </div>
}