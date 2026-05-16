import { periods, reformers, reforms } from "../data/catalog";

export function getCatalogIssues() {
  const periodIds = new Set(periods.map((period) => period.id));
  const reformerIds = new Set(reformers.map((reformer) => reformer.id));
  const reformIds = new Set(reforms.map((reform) => reform.id));
  const issues: string[] = [];

  reforms.forEach((reform) => {
    if (!periodIds.has(reform.periodId)) {
      issues.push(`Реформа "${reform.title}" ссылается на неизвестный период ${reform.periodId}`);
    }

    if (!reformerIds.has(reform.reformerId)) {
      issues.push(
        `Реформа "${reform.title}" ссылается на неизвестного реформатора ${reform.reformerId}`
      );
    }
  });

  reformers.forEach((reformer) => {
    if (!periodIds.has(reformer.periodId)) {
      issues.push(
        `Реформатор "${reformer.name}" ссылается на неизвестный период ${reformer.periodId}`
      );
    }

    reformer.mainReformIds.forEach((reformId) => {
      if (!reformIds.has(reformId)) {
        issues.push(`Реформатор "${reformer.name}" ссылается на неизвестную реформу ${reformId}`);
      }
    });
  });

  return issues;
}
