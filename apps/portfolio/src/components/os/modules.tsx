import type { ComponentType } from "react";
import {
  BriefcaseBusiness,
  FlaskConical,
  FolderKanban,
  GraduationCap,
  Layers,
  Mail,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Projects } from "../projects";
import { Lab } from "../lab";
import { Experience } from "../experience";
import { SoftSkills } from "../soft-skills";
import { Education } from "../education";
import { Stack } from "../stack";
import { AiWorkflow } from "../ai-workflow";
import { Contact } from "../contact";

export type ModuleId = "work" | "lab" | "experience" | "people" | "education" | "stack" | "ai" | "contact";

export interface OsModule {
  id: ModuleId;
  icon: LucideIcon;
  /** Seção da página reaproveitada dentro da janela. */
  Content: ComponentType;
}

/** Ordem do dock: do que mais interessa ao recrutador ao que menos (funil invertido). */
export const MODULES: OsModule[] = [
  { id: "work", icon: FolderKanban, Content: Projects },
  { id: "lab", icon: FlaskConical, Content: Lab },
  { id: "experience", icon: BriefcaseBusiness, Content: Experience },
  { id: "people", icon: Users, Content: SoftSkills },
  { id: "ai", icon: Sparkles, Content: AiWorkflow },
  { id: "stack", icon: Layers, Content: Stack },
  { id: "education", icon: GraduationCap, Content: Education },
  { id: "contact", icon: Mail, Content: Contact },
];

export function getModule(id: ModuleId): OsModule {
  const found = MODULES.find((m) => m.id === id);
  if (!found) throw new Error(`Unknown module: ${id}`);
  return found;
}
