"use client"

import { Button } from "@/components/ui/button"
import { useTimer } from "@/components/timer-provider"
import { formatTime } from "@/lib/time"

const TIMER_BUTTON_CLASSES = "text-lg hover:text-brass px-6 h-14"

export function MainTimer() {
    const { status, remaining, overtime, progress, isOvertime, isBreakOver, handleStart, handlePause, handleResume, handleBreak, handleStop } = useTimer();
    let ringSrc = (status === "focus") ? "/focus_timer.png" : "/faded_timer.png";

    return  <div>
                <div className="w-146 relative">
                    <img className="w-full" src="/trans_timer.png" alt="" /> 
                    {isOvertime && <img src="/red_timer.png" className="w-full absolute inset-0 animate-pulse" alt="" />}
                    {!isOvertime && <img className="w-full absolute inset-0" src={ringSrc} alt="" style={{
                                        maskImage: `conic-gradient(from 0deg at 49.2% 57.9%, black ${progress * 360}deg, transparent 0)`,
                                        WebkitMaskImage: `conic-gradient(from 0deg at 49.2% 57.9%, black ${progress * 360}deg, transparent 0)`,
                                    }}/> }
                    <div className={`text-6xl lining-nums tabular-nums absolute left-[49.2%] top-[57.9%] -translate-x-1/2 -translate-y-1/2 ${isOvertime ? "text-destructive" : (status === "focus" ? "text-brass" : "text-brass/40")}`}>
                        { formatTime(isOvertime ? overtime : remaining, isOvertime) } 
                    </div>
                </div>
                <div className="flex gap-2 justify-center">
                    {(status === "idle" || isBreakOver) && <Button onClick={handleStart} className={TIMER_BUTTON_CLASSES}>start</Button>}
                    {status === "focus" && !isOvertime && <Button onClick={handlePause} className={TIMER_BUTTON_CLASSES}>pause</Button>}
                    {status === "paused" && <Button onClick={handleResume} className={TIMER_BUTTON_CLASSES}>resume</Button>}
                    {isOvertime && <Button onClick={handleBreak} className={TIMER_BUTTON_CLASSES}>break</Button>}
                    {status !== "idle" && <Button onClick={handleStop} className={TIMER_BUTTON_CLASSES}>stop</Button>}                
                </div>
            </div>
}