import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Numbers } from "@/components/numbers";
import { Pillars } from "@/components/pillars";
import { Projects } from "@/components/projects";
import { Lab } from "@/components/lab";
import { Footer } from "@/components/footer";
import { Experience } from "@/components/experience";
import { Stack } from "@/components/stack";
import { AiWorkflow } from "@/components/ai-workflow";
import { Contact } from "@/components/contact";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Numbers />
        <Pillars />
        <Projects />
        <Lab />
        <Experience />
        <Stack />
        <AiWorkflow />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
