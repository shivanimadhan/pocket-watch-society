"use client"

import { useTimer } from "@/components/timer-provider"
import { formatDuration } from "@/lib/time"

export function StudiedToday() {
    const { studiedToday } = useTimer();

    return <p className="text-brass text-lg">
        {formatDuration(studiedToday)}
    </p>
}