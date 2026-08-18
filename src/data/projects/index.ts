import castvote from "./castvote";
import pickupLogistics from "./pickup-logistics";
import agora from "./agora";
import esusuApi from "./esusu-api";
import type { Project } from "./types";

export type { Project };

export const projects: Project[] = [castvote, pickupLogistics, agora, esusuApi];

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);