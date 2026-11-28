import { useState } from "react";
import type { Prediction } from "./api";
import type { CompetitionParty } from "./seats";

const partyOrder = new Intl.Collator("es", { sensitivity: "base" });
const participantCellStyle =
  "sticky left-0 z-10 min-w-28 max-w-36 border-r border-zinc-200 bg-zinc-100 px-3 py-2 text-left wrap-anywhere dark:border-zinc-700 dark:bg-zinc-800";
const activeColumnBackground = "bg-sky-100 dark:bg-sky-950";
const sortArrows = { ascending: "↑", descending: "↓" };
const partyAcronyms: Partial<Record<string, string>> = {
  "es-adelante-andalucia": "AA",
  "es-frente-amplio": "FA",
  "es-compromis": "CFV",
};

export default function PredictionComparison({
  parties,
  predictions,
}: {
  parties: CompetitionParty[];
  predictions: Prediction[];
}) {
  const [selectedSort, setSort] = useState<{
    partyId: string;
    direction: "ascending" | "descending";
  }>();
  // Every party has the same number of predictions, so sorting by total also sorts by average.
  const sortedParties = parties
    .map((party) => ({
      ...party,
      total: predictions.reduce((sum, { seats }) => sum + seats[party.id], 0),
    }))
    .sort(
      (a, b) =>
        b.total - a.total || partyOrder.compare(a.shortName, b.shortName),
    );
  const defaultParty = sortedParties[0];
  const sort =
    selectedSort ??
    (defaultParty && {
      partyId: defaultParty.id,
      direction: "descending" as const,
    });
  const sortedPredictions = sort
    ? [...predictions].sort((a, b) => {
        const difference = a.seats[sort.partyId] - b.seats[sort.partyId];
        return sort.direction === "ascending" ? difference : -difference;
      })
    : predictions;

  return (
    <section aria-labelledby="comparison-title" className="min-w-0 space-y-3">
      <h2 id="comparison-title" className="text-xl font-bold">
        Comparativa de porras
      </h2>
      <div
        role="region"
        aria-labelledby="comparison-title"
        tabIndex={0}
        className="overflow-x-auto rounded-2xl border border-zinc-200 focus-visible:ring-2 focus-visible:ring-zinc-500 dark:border-zinc-700"
      >
        <table
          aria-labelledby="comparison-title"
          className="min-w-full text-sm"
        >
          <thead className="bg-zinc-100 dark:bg-zinc-800">
            <tr>
              <th scope="col" className={participantCellStyle}>
                <span className="sr-only">Participante</span>
              </th>
              {sortedParties.map(({ id, name, shortName }) => {
                const label = partyAcronyms[id] ?? shortName;
                const direction =
                  sort?.partyId === id ? sort.direction : undefined;
                const nextDirection =
                  direction === "descending" ? "ascending" : "descending";

                return (
                  <th
                    key={id}
                    scope="col"
                    aria-sort={direction}
                    className={`min-w-16 p-0 ${direction ? activeColumnBackground : ""}`}
                  >
                    <button
                      type="button"
                      title={name}
                      aria-label={`${label}${label !== name ? ` (${name})` : ""}: ordenar por escaños de ${nextDirection === "ascending" ? "menor a mayor" : "mayor a menor"}`}
                      onClick={() =>
                        setSort({ partyId: id, direction: nextDirection })
                      }
                      className="flex min-h-11 w-full items-center justify-between gap-2 px-3 py-2 text-left hover:underline focus-visible:outline-offset-[-2px]"
                    >
                      <span className="whitespace-nowrap">{label}</span>
                      {direction && (
                        <span aria-hidden="true">{sortArrows[direction]}</span>
                      )}
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {sortedPredictions.map(({ id: predictionId, alias, seats }) => (
              <tr
                key={predictionId}
                className="border-t border-zinc-200 dark:border-zinc-700"
              >
                <th
                  scope="row"
                  className={`${participantCellStyle} font-medium`}
                >
                  {alias}
                </th>
                {sortedParties.map(({ id }) => (
                  <td
                    key={id}
                    className={`px-3 py-2 text-right tabular-nums ${sort?.partyId === id ? activeColumnBackground : ""}`}
                  >
                    {seats[id]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
