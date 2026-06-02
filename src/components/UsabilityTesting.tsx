import { Section } from "./Section";
import {
  usabilityReport,
  type UsabilityBlock,
  type MetricGridBlock,
  type TextBlock,
  type TableBlock,
  type PriorityListBlock,
  type ListBlock,
  type HeuristicsBlock,
  type TestimonialsBlock,
  type PriorityItem,
} from "../data/usability";

export function UsabilityTesting() {
  return (
    <Section
      id="pruebas"
      number="07"
      eyebrow="Pruebas de usabilidad"
      title="Validación con usuarios reales y evaluación heurística."
      lead={usabilityReport.summary}
    >
      <div className="space-y-12">
        {usabilityReport.blocks.map((block, i) => (
          <BlockRenderer key={`${block.type}-${i}`} block={block} />
        ))}
      </div>
    </Section>
  );
}

function BlockRenderer({ block }: { block: UsabilityBlock }) {
  switch (block.type) {
    case "metricGrid":
      return <MetricGrid block={block} />;
    case "text":
      return <TextSection block={block} />;
    case "table":
      return <DataTable block={block} />;
    case "priorityList":
      return <PriorityList block={block} />;
    case "list":
      return <RecommendationList block={block} />;
    case "heuristics":
      return <Heuristics block={block} />;
    case "testimonials":
      return <Testimonials block={block} />;
    default:
      return null;
  }
}

/* ---------- shared header ---------- */

function BlockHeader({ title, note }: { title: string; note?: string }) {
  return (
    <div className="mb-5">
      <h3
        className="text-[22px] text-dark-gray leading-tight"
        style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}
      >
        {title}
      </h3>
      {note && (
        <p className="text-[13px] leading-[1.6] text-content-2 mt-2 max-w-3xl">
          {note}
        </p>
      )}
    </div>
  );
}

/* ---------- metricGrid ---------- */

function MetricGrid({ block }: { block: MetricGridBlock }) {
  return (
    <div>
      <BlockHeader title={block.title} note={block.note} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {block.metrics.map((m) => (
          <article key={m.label} className="card card-hover p-6 relative overflow-hidden">
            <div
              className="absolute top-0 left-0 h-[3px] w-12"
              style={{ background: "var(--color-banorte-red)" }}
              aria-hidden
            />
            <div
              className="text-[30px] leading-none text-dark-gray mb-3 tabular-nums"
              style={{ fontFamily: "var(--font-heading)", fontWeight: 700 }}
            >
              {m.value}
            </div>
            <div
              className="text-[12px] uppercase tracking-[0.12em] text-banorte-gray leading-snug"
              style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}
            >
              {m.label}
            </div>
            {m.note && (
              <p className="text-[12px] leading-[1.5] text-content-2 mt-2">{m.note}</p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

/* ---------- text ---------- */

function TextSection({ block }: { block: TextBlock }) {
  return (
    <div>
      <BlockHeader title={block.title} />
      <div className="card p-7 space-y-4">
        {block.paragraphs.map((p, i) => (
          <p key={i} className="text-[15px] leading-[1.7] text-banorte-gray">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}

/* ---------- table ---------- */

function isNA(value: string) {
  return value.trim().toUpperCase() === "N/A";
}

function DataTable({ block }: { block: TableBlock }) {
  return (
    <div>
      <BlockHeader title={block.title} note={block.note} />
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-bg-2 border-b border-bg-1">
                {block.columns.map((col, i) => (
                  <th
                    key={i}
                    className="px-4 py-3 text-[11px] uppercase tracking-[0.1em] text-banorte-gray whitespace-nowrap"
                    style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, ri) => (
                <tr
                  key={ri}
                  className="border-b border-bg-1 last:border-0 transition-colors hover:bg-bg-3"
                >
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={`px-4 py-3 text-[13.5px] whitespace-nowrap ${
                        isNA(cell)
                          ? "text-content-4 italic"
                          : ci === 0
                            ? "text-dark-gray"
                            : "text-banorte-gray"
                      }`}
                      style={
                        ci === 0
                          ? { fontFamily: "var(--font-heading)", fontWeight: 600 }
                          : { fontFamily: "var(--font-mono)" }
                      }
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ---------- priorityList ---------- */

const priorityMeta: Record<
  PriorityItem["prioridad"],
  { label: string; pill: string }
> = {
  alta: { label: "Prioridad alta", pill: "pill pill-red" },
  media: { label: "Prioridad media", pill: "pill pill-warning" },
  baja: { label: "Prioridad baja", pill: "pill pill-positive" },
};

function PriorityList({ block }: { block: PriorityListBlock }) {
  return (
    <div>
      <BlockHeader title={block.title} />
      <div className="grid gap-4">
        {block.items.map((item) => {
          const meta = priorityMeta[item.prioridad];
          return (
            <article
              key={item.id}
              className="card card-hover p-6 flex flex-col sm:flex-row gap-4 relative overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 h-full w-[3px]"
                style={{
                  background:
                    item.prioridad === "alta"
                      ? "var(--color-banorte-red)"
                      : item.prioridad === "media"
                        ? "var(--color-warning)"
                        : "var(--color-positive)",
                }}
                aria-hidden
              />
              <div
                className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-lg text-[14px] text-white"
                style={{
                  background:
                    item.prioridad === "alta"
                      ? "var(--color-banorte-red)"
                      : item.prioridad === "media"
                        ? "var(--color-warning)"
                        : "var(--color-positive)",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 700,
                }}
                aria-hidden
              >
                {item.id}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <h4
                    className="text-[16px] text-dark-gray leading-tight"
                    style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}
                  >
                    {item.problema}
                  </h4>
                  <span className={meta.pill}>{meta.label}</span>
                </div>
                <p className="text-[14px] leading-[1.6] text-banorte-gray mb-3">
                  {item.descripcion}
                </p>
                <div
                  className="text-[11px] uppercase tracking-[0.1em] text-content-3"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  Módulo · {item.modulo}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- list ---------- */

function RecommendationList({ block }: { block: ListBlock }) {
  return (
    <div>
      <BlockHeader title={block.title} />
      <div className="card p-7">
        <ol className="grid gap-4 sm:grid-cols-2">
          {block.items.map((item, i) => {
            const [head, ...rest] = item.split(":");
            const hasHead = rest.length > 0;
            return (
              <li key={i} className="flex items-start gap-3">
                <span
                  className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full text-[12px] text-banorte-red"
                  style={{
                    background: "rgba(235, 0, 41, 0.08)",
                    border: "1px solid rgba(235, 0, 41, 0.18)",
                    fontFamily: "var(--font-heading)",
                    fontWeight: 600,
                  }}
                >
                  {i + 1}
                </span>
                <span className="text-[14px] leading-[1.6] text-banorte-gray">
                  {hasHead ? (
                    <>
                      <strong className="text-dark-gray" style={{ fontWeight: 600 }}>
                        {head}:
                      </strong>
                      {rest.join(":")}
                    </>
                  ) : (
                    item
                  )}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/* ---------- heuristics ---------- */

function Heuristics({ block }: { block: HeuristicsBlock }) {
  const evaluators = Object.keys(block.heuristicas[0]?.scores ?? {});
  const max = 5;

  return (
    <div>
      <BlockHeader title={block.title} note={block.note} />
      <div className="card p-7">
        <div className="grid gap-4">
          {block.heuristicas.map((h) => {
            const pct = (h.promedio / max) * 100;
            const tone =
              h.promedio >= 4
                ? "var(--color-positive)"
                : h.promedio >= 3
                  ? "var(--color-warning)"
                  : "var(--color-banorte-red)";
            return (
              <div key={h.num} className="grid sm:grid-cols-[1fr_auto] gap-x-4 gap-y-2 items-center">
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2 mb-1.5">
                    <span
                      className="text-[11px] text-content-3"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      H{String(h.num).padStart(2, "0")}
                    </span>
                    <span
                      className="text-[14px] text-dark-gray leading-tight"
                      style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}
                    >
                      {h.nombre}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-bg-1 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, background: tone }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:justify-end">
                  <span
                    className="text-[18px] tabular-nums text-dark-gray min-w-[44px] text-right"
                    style={{ fontFamily: "var(--font-heading)", fontWeight: 700 }}
                  >
                    {h.promedio.toFixed(1)}
                  </span>
                  <div className="hidden md:flex items-center gap-1">
                    {evaluators.map((ev) => (
                      <span
                        key={ev}
                        title={`${ev}: ${h.scores[ev]}`}
                        className="inline-flex items-center justify-center w-6 h-6 rounded text-[11px] tabular-nums text-content-2 bg-bg-2 border border-bg-1"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {h.scores[ev]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {evaluators.length > 0 && (
          <div className="hidden md:flex flex-wrap items-center gap-x-4 gap-y-1 mt-6 pt-5 border-t border-bg-1">
            <span
              className="text-[10px] uppercase tracking-[0.18em] text-content-3"
              style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}
            >
              Evaluadores
            </span>
            {evaluators.map((ev) => (
              <span key={ev} className="text-[12px] text-banorte-gray">
                {ev}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="grid gap-3 mt-5">
        {block.hallazgos.map((h, i) => (
          <div key={i} className="card-accent p-5 flex items-start gap-3">
            <span
              className="shrink-0 mt-1 w-1.5 h-1.5 rounded-full"
              style={{ background: "var(--color-banorte-red)" }}
              aria-hidden
            />
            <p className="text-[14px] leading-[1.6] text-dark-gray">{h}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- testimonials ---------- */

function Testimonials({ block }: { block: TestimonialsBlock }) {
  return (
    <div>
      <BlockHeader title={block.title} />
      <div className="grid sm:grid-cols-2 gap-4">
        {block.items.map((t) => (
          <article key={t.usuario} className="card card-hover p-6 flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <span
                className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full text-[14px] text-banorte-red"
                style={{
                  background: "rgba(235, 0, 41, 0.08)",
                  border: "1px solid rgba(235, 0, 41, 0.18)",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 700,
                }}
                aria-hidden
              >
                {t.usuario.charAt(0)}
              </span>
              <div className="min-w-0">
                <h4
                  className="text-[15px] text-dark-gray leading-tight"
                  style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}
                >
                  {t.usuario}
                </h4>
                <span
                  className="text-[11px] uppercase tracking-[0.1em] text-content-3"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  Evaluó · {t.evaluador}
                </span>
              </div>
            </div>
            <p className="text-[14px] leading-[1.65] text-banorte-gray">{t.resumen}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
