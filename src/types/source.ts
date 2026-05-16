export type ReformSource = {
  id: string;
  reformId: string;
  title: string;
  year: string;
  type: "Документ" | "Закон" | "Справка" | "Исторический источник";
  description: string;
  url?: string;
};

export type GlossaryTerm = {
  id: string;
  term: string;
  definition: string;
  context: string;
  relatedReformIds: string[];
};
