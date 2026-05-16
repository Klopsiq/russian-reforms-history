import type { ReformFilters } from "../components/FilterPanel";
import type { Reform } from "../types/reform";
import type { Reformer } from "../types/reformer";

export const emptyFilters: ReformFilters = {
  query: "",
  periodId: "",
  reformerId: "",
  sphere: "",
  century: ""
};

export function filterReforms(
  reforms: Reform[],
  reformers: Reformer[],
  filters: ReformFilters
) {
  const query = filters.query.trim().toLowerCase();

  return reforms.filter((reform) => {
    const reformer = reformers.find((item) => item.id === reform.reformerId);
    const textMatches =
      !query ||
      reform.title.toLowerCase().includes(query) ||
      reformer?.name.toLowerCase().includes(query);

    return (
      textMatches &&
      (!filters.periodId || reform.periodId === filters.periodId) &&
      (!filters.reformerId || reform.reformerId === filters.reformerId) &&
      (!filters.sphere || reform.sphere === filters.sphere) &&
      (!filters.century || reform.century === filters.century)
    );
  });
}
