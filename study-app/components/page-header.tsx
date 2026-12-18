import { MiniTimer } from "@/components/mini-timer"
import Link from "next/link"
import { LogoutButton } from "./logout-button";

export function PageHeader({ title, showHome = true }: { title: string; showHome?: boolean }) {
    return <div>
                <div className="flex w-full justify-between items-center">
                    <div className="flex gap-4 items-center">
                        {showHome && <Link href="/dashboard"> 
                            <img className="w-16" src="/clockoo.png" alt="lounge" /> 
                        </Link>}
                        <h1 className="text-brass italic"> {title} </h1>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                        <LogoutButton />
                        <MiniTimer />
                    </div>
                </div>
                <hr className="border-brass/40 my-4" />
        </div>
}