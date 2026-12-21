const caption =
  "Unvalidated research proposal. Mathnetica has not implemented or experimentally verified this architecture.";

const layers = [
  {
    label: "Governance",
    items: ["Security policy", "Authorised transition decisions"],
  },
  {
    label: "Control plane",
    items: [
      "Discovery and inventory",
      "Compatibility assessment",
      "Policy engine",
      "Migration orchestration",
      "Verification",
      "Audit",
    ],
  },
  {
    label: "Distributed enforcement",
    items: [
      "Kubernetes and cloud infrastructure",
      "API gateways and service meshes",
      "PKI",
      "Infrastructure-specific adapters",
    ],
  },
  {
    label: "Feedback",
    items: [
      "Operational health",
      "Compliance status",
      "Migration verification",
    ],
  },
];

export function CryptographicControlPlaneDiagram() {
  return (
    <figure className="my-10 border border-border bg-surface px-4 py-6 sm:px-6">
      <p className="font-mono text-[0.7rem] tracking-[0.16em] text-muted">
        FIG. CONCEPTUAL · V0.1
      </p>
      <p className="mt-2 text-base text-foreground">
        Mathnetica — Cryptographic Control Plane
      </p>
      <p className="mt-1 text-sm text-muted">
        Conceptual architecture. Central governance, distributed enforcement.
      </p>
      <ol className="mt-6 space-y-3">
        {layers.map((layer, index) => (
          <li key={layer.label} className="border border-border px-4 py-3">
            <p className="font-mono text-[0.7rem] tracking-wide text-primary">
              0{index + 1} · {layer.label}
            </p>
            <ul className="mt-2 grid gap-1 sm:grid-cols-2">
              {layer.items.map((item) => (
                <li key={item} className="text-sm text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 font-mono text-[0.75rem] leading-relaxed tracking-wide text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
