import type { DemoExperienceCopy } from "@/content/types";

export interface DemoAction {
  type: string;
  seq: number;
}

export interface DemoChildProps<TCopy> {
  copy: TCopy;
  action: DemoAction;
}

export type FinDemoCopy = DemoExperienceCopy["fin"];
export type StudioDemoCopy = DemoExperienceCopy["studio"];
export type AureaDemoCopy = DemoExperienceCopy["aurea"];
export type OxideDemoCopy = DemoExperienceCopy["oxidezap"];
