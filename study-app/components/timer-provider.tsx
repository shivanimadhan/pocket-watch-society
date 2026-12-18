"use client"

import { createContext, useContext, useState, useEffect } from "react"


const FOCUS_MS = 15 * 1000
const REST_MS = 5 * 1000

type Status = "idle" | "focus" | "paused" | "break"
type FocusTimerContextValue = {
    status: Status,
    remaining: number,
    studiedToday: number,
    overtime: number,
    progress: number,
    isOvertime: boolean,
    isBreakOver: boolean,
    handleStart: () => void,
    handlePause: () => void,
    handleResume: () => void,
    handleBreak: () => void,
    handleStop: () => void,
}

const TimerContext = createContext<FocusTimerContextValue | null>(null);

export function TimerProvider ( { children }: { children: React.ReactNode }) {
    const [endTime, setEndTime] = useState<number | null>(null);
    const [pausedRem, setPausedRem] = useState<number | null>(null);
    const [now, setNow] = useState<number>(0);
    const [status, setStatus] = useState<Status>("idle");
    const [studiedMs, setStudiedMs] = useState<number>(0);
    const [focusStartedAt, setFocusStartedAt] = useState<number | null>(null);

    function endFocusStretch () 
    {
        if (focusStartedAt !== null)
        {
            setStudiedMs( prev => prev + (Date.now() - focusStartedAt) );
            setFocusStartedAt( null );
        }
    }

    function handleStart () {
        setEndTime( Date.now() + FOCUS_MS );
        setNow( Date.now() );
        setStatus( "focus" );
        setFocusStartedAt( Date.now() );
    }

    function handleBreak () {
        setEndTime( Date.now() + REST_MS );
        setNow( Date.now() );
        setStatus( "break" );
        endFocusStretch();
    }

    function handlePause () {
        if (endTime !== null) { 
            setPausedRem ( endTime - Date.now() ); 
            setEndTime ( null );
            setStatus( "paused" );
        }
        endFocusStretch();
    }

    function handleResume () {
       if (pausedRem !== null) { 
            setNow ( Date.now() );
            setFocusStartedAt( Date.now() );
            setEndTime ( Date.now() + pausedRem ); 
            setPausedRem ( null );
            setStatus( "focus" );
        }
    }

    function handleStop () {
        setEndTime( null );
        setPausedRem( null );
        setStatus( "idle" );
        endFocusStretch();
    }

    useEffect(() => {
        if (endTime === null) return;
        const id = setInterval(() => { setNow(Date.now()); }, 1000);
        return () => clearInterval(id);
    }, [endTime]);

    let remaining: number;
    let studiedToday: number;
    let progress: number;
    const isOvertime = status === "focus" && endTime !== null && now > endTime;
    const overtime = isOvertime ? (now - (endTime ?? 0)) : 0;
    const isBreakOver = status === "break" && endTime !== null && now >= endTime

    switch (status) {
        case "idle":
            remaining = FOCUS_MS;
            studiedToday = studiedMs;
            progress = 1;
            break;
        case "focus":
            remaining = Math.max(0, (endTime ?? 0) - now);
            studiedToday = studiedMs + (now - (focusStartedAt ?? 0));
            progress = remaining / FOCUS_MS;
            break;
        case "break":
            remaining = Math.max(0, (endTime ?? 0) - now);
            studiedToday = studiedMs;
            progress = remaining / REST_MS;
            break;
        case "paused":
            remaining = pausedRem ?? 0;
            studiedToday = studiedMs;
            progress = remaining / FOCUS_MS;
            break;
        default:
            remaining = 0;
            studiedToday = studiedMs;
            progress = 1;
    }

    return (
        <TimerContext.Provider value={{ status, remaining, studiedToday, overtime, progress, isOvertime, isBreakOver, handleStart, handlePause, handleResume, handleBreak, handleStop}}>
            {children}
        </TimerContext.Provider>
    );
}

export function useTimer() {
    const context = useContext(TimerContext);
    if (context === null) { throw new Error ( "useTimer must be used inside TimerProvider" )};
    return context;
}