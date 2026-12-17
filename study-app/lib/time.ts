export function formatTime(milliseconds: number, isOvertime: boolean) : string {
    const total_seconds = isOvertime ? Math.floor(milliseconds / 1000) : Math.ceil(milliseconds / 1000);
    const hours = Math.floor(total_seconds / 3600);
    const minutes = Math.floor((total_seconds % 3600) / 60);
    const seconds = total_seconds % 60;
    return `${(isOvertime && total_seconds > 0) ? "+" : ""}${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function formatDuration(milliseconds: number) : string {
    const total_minutes = Math.floor(milliseconds / (60 * 1000));
    const hours = Math.floor(total_minutes / 60);
    const minutes = total_minutes % 60;
    return `${(hours > 0) ? hours + " hr " : ""}${minutes} min`;
}