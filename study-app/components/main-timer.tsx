"use client"

import { Button } from "@/components/ui/button"
import { useTimer } from "@/components/timer-provider"
import { formatTime } from "@/lib/time"

const TIMER_BUTTON_CLASSES = "text-lg hover:text-brass px-6 h-14"

export function MainTimer() {
    const { status, remaining, overtime, isOvertime, isBreakOver, handleStart, handlePause, handleResume, handleBreak, handleStop } = useTimer();

    return  <div>
                <div className={`text-7xl ${isOvertime ? "text-destructive" : (status === "focus" ? "text-brass" : "text-brass/40")}`}>
                    { formatTime(isOvertime ? overtime : remaining, isOvertime) } 
                </div>
                <div className="flex gap-2 justify-center py-6">
                    {(status === "idle" || isBreakOver) && <Button onClick={handleStart} className={TIMER_BUTTON_CLASSES}>start</Button>}
                    {status === "focus" && !isOvertime && <Button onClick={handlePause} className={TIMER_BUTTON_CLASSES}>pause</Button>}
                    {status === "paused" && <Button onClick={handleResume} className={TIMER_BUTTON_CLASSES}>resume</Button>}
                    {isOvertime && <Button onClick={handleBreak} className={TIMER_BUTTON_CLASSES}>break</Button>}
                    {status !== "idle" && <Button onClick={handleStop} className={TIMER_BUTTON_CLASSES}>stop</Button>}                
                </div>
            </div>
}