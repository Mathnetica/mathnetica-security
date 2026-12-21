const caption =
  "Conceptual strategic model only. The diagram does not represent measured national capability, timelines or empirical findings.";

const dimensions = [
  { label: "Governance", detail: "Authority, policy and accountability" },
  { label: "Sovereignty", detail: "Control over dependencies and change" },
  { label: "Procurement", detail: "Upgradeability written into acquisition" },
  { label: "Interoperability", detail: "Coordinated transition with partners" },
  {
    label: "Operational resilience",
    detail: "Continuity while cryptography changes",
  },
];

export function QuantumAgilityDiagram() {
  return (
    <figure className="my-10 border border-border bg-surface px-4 py-6 sm:px-6">
      <p className="font-mono text-[0.7rem] tracking-[0.16em] text-muted">
        FIG. CONCEPTUAL
      </p>
      <p className="mt-2 text-base text-foreground">
        Quantum agility as a national security capability
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {dimensions.map((item, index) => (
          <div
            key={item.label}
            className="border border-border px-4 py-3"
            style={
              index === 0
                ? {
                    borderColor: "var(--primary)",
                    background:
                      "color-mix(in srgb, var(--primary) 10%, transparent)",
                  }
                : undefined
            }
          >
            <p className="font-mono text-[0.7rem] tracking-wide text-primary">
              0{index + 1}
            </p>
            <p className="mt-1 text-sm text-foreground">{item.label}</p>
            <p className="mt-1 text-sm text-muted">{item.detail}</p>
          </div>
        ))}
        <div className="border border-border px-4 py-3 sm:col-span-2">
          <p className="text-sm text-foreground">
            These dimensions are interdependent. Weakness in one constrains the
            others.
          </p>
        </div>
      </div>
      <figcaption className="mt-4 font-mono text-[0.75rem] leading-relaxed tracking-wide text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
