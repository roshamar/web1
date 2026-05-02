import { HeroSection } from "@/components/ui/hero-3";
import { Header } from "@/components/ui/header-3";

export default function Home() {
  return (
    <div
      className="flex min-h-screen w-full flex-col"
      style={{ backgroundColor: "hsl(var(--background))" }}
    >
      <Header />
      <main className="flex-1 pb-24">
        <HeroSection />
      </main>
    </div>
  );
}
