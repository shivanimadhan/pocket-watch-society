import type { Metadata } from "next";
import { IM_Fell_English, EB_Garamond } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { TimerProvider } from "@/components/timer-provider"; 

const IMFellEnglish = IM_Fell_English({
  variable:"--font-im-fell-english", 
  subsets:["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const EBGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "pocket watch society",
  description: "an MCAT study app",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", IMFellEnglish.variable, EBGaramond.variable)}
    >
      <body className="min-h-full flex flex-col">
        <TimerProvider> {children} </TimerProvider>
      </body>
    </html>
  );
}
