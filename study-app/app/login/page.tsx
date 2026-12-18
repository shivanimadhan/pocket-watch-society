"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/page-header"

export default function LoginPage() {
    const [email, setEmail] = useState<string>("");
    const [sent, setSent] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        const supabase = createClient();
        const { error: signInError } = await supabase.auth.signInWithOtp({
            email,
            options: { emailRedirectTo: `${window.location.origin}/auth/confirm` },
        });

        if (signInError) { setError(signInError.message) } else { setSent(true) };
    }

    return (
        <main className="flex flex-1 flex-col p-16">
            <PageHeader title="foyer" showHome={false} />
            <div className="flex-1 flex flex-col justify-center items-center">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4 items-center">
                            <div className="flex flex-col gap-6 w-80 h-60 border border-brass/40 p-8 justify-center items-center">
                                <div className="flex flex-col gap-1 items-center">
                                    <h3>swear into</h3>
                                    <p className="text-brass">pocket watch society</p>
                                </div>
                                <input className="border border-brass/20 bg-black/20 w-60 px-8 h-14 text-foreground-1 outline-none focus:border-brass" type="email" required placeholder="mail address" value={email} onChange={(e) => setEmail(e.target.value)} />
                            </div>
                            <Button className="hover:text-brass" type="submit">authenticate</Button>
                            { sent && <h4 className="italic text-brass">check your mail</h4> }
                    </form>
                { error && <h4 className="italic text-destructive">{error}</h4> }
            </div>
        </main>
    )
}


