import { buttonVariants } from "@/components/ui/button"
import { Clock } from "@/components/status"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function Home() {
  return (
    <main className="flex-1 flex flex-col justify-center gap- p-16">
      <h1 className="text-brass italic">lounge</h1>
      <hr className="border-brass/40 my-4" />
      <div className="flex items-center gap-4">
        <img className="w-36 origin-top motion-safe:animate-wobble" src="/clockoo.png" alt="clockoo" /> <Clock />
      </div>
    </main>
  );
}