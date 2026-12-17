import { FocusTimer } from "@/components/focus-timer"

export default function Home() {
  return (
    <main className="flex-1 flex flex-col justify-center items-center text-center gap-4">
      <FocusTimer />
    </main>
  );
}