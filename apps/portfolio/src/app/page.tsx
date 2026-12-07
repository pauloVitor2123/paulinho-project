import { Nav } from "@/components/nav";
import { BentoGrid } from "@/components/bento/bento-grid";
import { Pillars } from "@/components/pillars";
import { Projects } from "@/components/projects";
import { Lab } from "@/components/lab";
import { Footer } from "@/components/footer";
import { Experience } from "@/components/experience";
import { Stack } from "@/components/stack";
import { AiWorkflow } from "@/components/ai-workflow";
import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { SoftSkills } from "@/components/soft-skills";
import { Dock } from "@/components/os/dock";
import { OsWindow } from "@/components/os/os-window";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <BentoGrid />
        <Pillars />
        <Projects />
        <Lab />
        <Experience />
        <SoftSkills />
        <Education />
        <Stack />
        <AiWorkflow />
        <Contact />
      </main>
      <Footer />
      <Dock />
      <OsWindow />
    </>
  );
}
