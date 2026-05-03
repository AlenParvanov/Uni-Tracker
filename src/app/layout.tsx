import "./globals.css";
import type { Metadata } from "next";
import { Sidebar } from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Uni Tracker",
  description: "Studienplan: Lehrveranstaltungen, Abgaben, Tests, Noten, Termine.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className="min-h-screen">
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 px-6 py-6 lg:px-10 lg:py-8 max-w-[1600px] w-full">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
