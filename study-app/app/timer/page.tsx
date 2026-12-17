import { MainTimer } from "@/components/main-timer"
import { PageHeader } from "@/components/page-header"

export default function Home() {
  return (
    <main className="flex-1 flex flex-col p-16">
        <PageHeader title="focus" />
        <div className="flex-1 flex flex-col justify-center items-center text-center">
            <MainTimer />
        </div>
    </main>
  );
}