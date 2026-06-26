import LoadingScreen from "@/app/components/LoadingScreen";
import ParticleCanvas from "@/app/components/ParticleCanvas";
import DotNav from "@/app/components/DotNav";
import MobileNav from "@/app/components/MobileNav";
import Hero from "@/app/components/Hero";
import Philosophy from "@/app/components/Philosophy";
import Projects from "@/app/components/Projects";
import Experience from "@/app/components/Experience";
import Contact from "@/app/components/Contact";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ParticleCanvas />
      <DotNav />
      <MobileNav />
      <div className="relative">
        <main className="relative z-10">
          <Hero />
          <Philosophy />
          <Projects />
          <Experience />
          <Contact />
        </main>
      </div>
    </>
  );
}

/* Original create-next-app starter page is preserved in git history (initial commit). */
