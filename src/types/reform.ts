export type ReformSphere =
  | "Государство"
  | "Экономика"
  | "Военное дело"
  | "Общество"
  | "Право"
  | "Культура"
  | "Образование";

export type Reform = {
  id: string;
  title: string;
  years: string;
  startYear: number;
  century: string;
  periodId: string;
  reformerId: string;
  sphere: ReformSphere;
  causes: string[];
  measures: string[];
  consequences: string[];
  significance: string;
  context?: string;
  before?: string;
  after?: string;
  beneficiaries?: string[];
  affectedGroups?: string[];
  shortResult?: string;
  historiography?: string;
  interestingFacts?: string[];
  longTermImpact?: string;
  evaluations?: {
    traditional: string;
    critical: string;
    debateQuestion: string;
  };
};
