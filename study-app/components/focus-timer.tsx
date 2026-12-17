"use client"

import { Button } from "@/components/ui/button"
import { useTimer } from "@/components/timer-provider"

const TIMER_BUTTON_CLASSES = "text-lg hover:text-brass px-6 h-14"

function formatTime(milliseconds: number, isOvertime: boolean) : string{
    const total_seconds = isOvertime ? Math.floor(milliseconds / 1000) : Math.ceil(milliseconds / 1000);
    const hours = Math.floor(total_seconds / 3600);
    const minutes = Math.floor((total_seconds % 3600) / 60);
    const seconds = total_seconds % 60;
    return `${(isOvertime && total_seconds > 0) ? "+" : ""}${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function FocusTimer() {
    const { status, remaining, overtime, isOvertime, isBreakOver, handleStart, handlePause, handleResume, handleBreak, handleStop } = useTimer();

    return  <div>
                <div className={`text-7xl ${isOvertime ? "text-destructive" : (status === "focus" ? "text-brass" : "text-brass/40")}`}>
                    { formatTime(isOvertime ? overtime : remaining, isOvertime) } 
                </div>
                <div className="flex gap-2 justify-center py-6">
                    {(status === "idle" || isBreakOver) && <Button onClick={handleStart} className={TIMER_BUTTON_CLASSES}>focus</Button>}
                    {status === "focus" && !isOvertime && <Button onClick={handlePause} className={TIMER_BUTTON_CLASSES}>pause</Button>}
                    {status === "paused" && <Button onClick={handleResume} className={TIMER_BUTTON_CLASSES}>resume</Button>}
                    {isOvertime && <Button onClick={handleBreak} className={TIMER_BUTTON_CLASSES}>break</Button>}
                    {status !== "idle" && <Button onClick={handleStop} className={TIMER_BUTTON_CLASSES}>stop</Button>}                
                </div>
            </div>
}