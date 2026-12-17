import { buttonVariants } from "@/components/ui/button"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function Home() {
  return (
    <main className="flex-1 flex flex-col justify-center items-center text-center gap-4">
      <h2>welcome to the</h2>
      <h1 className="text-brass">pocket watch society</h1>
      <img className="w-80 origin-top motion-safe:animate-wobble" src="/clockoo.png" alt="clockoo" />
      <Link href="/dashboard" className={cn(buttonVariants({ size: "lg" }), "text-lg hover:text-brass px-6 h-14")}>enter</Link>
    </main>
  );
}