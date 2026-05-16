import reformsJson from "./reforms.json";
import reformersJson from "./reformers.json";
import periodsJson from "./periods.json";
import reformSourcesJson from "./reformSources.json";
import glossaryJson from "./glossary.json";
import type { Period } from "../types/period";
import type { Reform } from "../types/reform";
import type { Reformer } from "../types/reformer";
import type { GlossaryTerm, ReformSource } from "../types/source";

export const reforms = reformsJson as Reform[];
export const reformers = reformersJson as Reformer[];
export const periods = periodsJson as Period[];
export const reformSources = reformSourcesJson as ReformSource[];
export const glossaryTerms = glossaryJson as GlossaryTerm[];

export const getPeriod = (id: string) => periods.find((period) => period.id === id);
export const getReformer = (id: string) =>
  reformers.find((reformer) => reformer.id === id);
export const getReform = (id: string) => reforms.find((reform) => reform.id === id);

export const reformsByReformer = (reformerId: string) =>
  reforms.filter((reform) => reform.reformerId === reformerId);

export const reformsByPeriod = (periodId: string) =>
  reforms.filter((reform) => reform.periodId === periodId);

export const sourcesByReform = (reformId: string) =>
  reformSources.filter((source) => source.reformId === reformId);

export const glossaryTermsByReform = (reformId: string) =>
  glossaryTerms.filter((term) => term.relatedReformIds.includes(reformId));
