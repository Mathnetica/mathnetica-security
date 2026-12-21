const caption =
  "Conceptual relationship only. The diagram does not represent measured scores, timelines or empirical findings.";

const pressures = [
  {
    label: "Cryptographic dependencies",
    detail: "Hardcoded algorithms, libraries, certificates, vendors",
  },
  {
    label: "Limited visibility",
    detail: "Incomplete inventories and undocumented assets",
  },
  {
    label: "Architectural coupling",
    detail: "Applications and infrastructure bound to specific mechanisms",
  },
  {
    label: "Migration complexity",
    detail: "Time, interoperability and validation burden",
  },
  {
    label: "Operational exposure",
    detail: "Continuity risk if change is delayed or poorly tested",
  },
];

const cdi = [
  "Visibility",
  "Coupling",
  "Complexity",
  "Exposure",
  "Validation",
];

export function CryptographicDebtDiagram() {
  return (
    <figure className="my-10 border border-border bg-surface px-4 py-6 sm:px-6">
      <p className="font-mono text-[0.7rem] tracking-[0.16em] text-muted">
        FIG. CONCEPTUAL
      </p>
      <p className="mt-2 text-base text-foreground">
        The accumulation of cryptographic debt
      </p>
      <ol className="mt-6 space-y-2">
        {pressures.map((item, index) => (
          <li
            key={item.label}
            className="grid gap-1 border border-border px-4 py-3 sm:grid-cols-[2rem_1fr]"
          >
            <span className="font-mono text-[0.7rem] text-primary">
              0{index + 1}
            </span>
            <span>
              <span className="block text-sm text-foreground">{item.label}</span>
              <span className="mt-1 block text-sm text-muted">{item.detail}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-6 border border-border px-4 py-3">
        <p className="font-mono text-[0.7rem] tracking-wide text-primary">
          Proposed CDI dimensions
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {cdi.map((item) => (
            <li
              key={item}
              className="border border-border px-2 py-1 font-mono text-[0.7rem] tracking-wide text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-muted">
          Candidate assessment dimensions only. No scores or weightings are
          implied.
        </p>
      </div>
      <figcaption className="mt-4 font-mono text-[0.75rem] leading-relaxed tracking-wide text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
