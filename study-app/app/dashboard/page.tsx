import { buttonVariants } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Clock } from "@/components/status"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function Home() {
  return (
    <main className="flex-1 flex flex-col justify-center gap- p-16">
      <h1 className="text-brass italic">lounge</h1>
      <hr className="border-brass/40 my-4" />
      <div className="flex items-center gap-4">
        <img className="w-36 origin-top motion-safe:animate-wobble" src="/clockoo.png" alt="clockoo" /> 
        <Clock />
      </div>
      <hr className="border-brass/40 my-4" />
      <h1>CHART COMING SOON</h1>
      <hr className="border-brass/20 my-4" />
      <div className="flex items-center gap-4">
        <Card className="flex-1 gap-4">
            {/* <CardHeader>
                <CardTitle className="italic text-2xl">timer</CardTitle>
            </CardHeader> */}
            <img className="w-40 self-center pt-8 pt-4" src="/clockoo.png" alt="clockoo" /> 
            <div className="flex items-center gap-2 px-8">
                <p className="text-brass text-lg"> [TIME]</p> 
                <p className="text-lg"> studied today</p>
            </div>
            <Link href="/timer" className={cn(buttonVariants({ size: "lg" }), "bg-black/20 text-lg hover:bg-black/20 hover:text-brass px-6 h-14 self-center")}>focus</Link>
        </Card>
         <Card className="flex-1 gap-4">
            {/* <CardHeader>
                <CardTitle className="italic text-2xl">flashcards</CardTitle>
            </CardHeader> */}
            <img className="w-40 self-center pt-8 pt-4" src="/clockoo.png" alt="clockoo" /> 
            <div className="flex items-center gap-2 px-8">
                <p className="text-brass text-lg"> [NUMBER]</p> 
                <p className="text-lg"> flashcards due</p>
            </div>
            <Link href="/flashcards" className={cn(buttonVariants({ size: "lg" }), "bg-black/20 text-lg hover:bg-black/20 hover:text-brass px-6 h-14 self-center")}>recall</Link>
        </Card>
      </div>
      <hr className="border-brass/20 my-4" />
      <div className="flex items-center grid grid-cols-2 gap-4 w-full">
        <h2>STUDY PLAN</h2>
        <h2>ERROR LOG</h2>
        <h2>NOTES</h2>
        <h2>TRACKERS</h2>
      </div>
    </main>
  );
}