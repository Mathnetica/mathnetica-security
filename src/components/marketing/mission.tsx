import { SectionIndex } from "@/components/ui/figure-meta";

export function Mission() {
  return (
    <section className="border-b border-border">
      <div className="grid lg:grid-cols-12">
        <div className="border-b border-border px-5 py-12 sm:px-7 lg:col-span-5 lg:border-r lg:border-b-0 lg:px-8 lg:py-14">
          <SectionIndex index="01" label="Mission" className="mb-5" />
          <h2 className="text-display text-[clamp(1.85rem,3.2vw,2.75rem)]">
            Resilience is engineered.
          </h2>
        </div>
        <div className="space-y-5 px-5 py-12 text-body sm:px-7 lg:col-span-7 lg:px-10 lg:py-14">
          <p>
            Mathnetica is an independent research and engineering initiative
            focused on cybersecurity, cryptography and quantum-era security —
            with applications in artificial intelligence, critical infrastructure
            and autonomous systems.
          </p>
          <p>
            Quantum security is a strategic foundation of our research and
            engineering agenda. We work at the intersection of mathematics,
            cryptography and European technological sovereignty — and welcome
            collaboration with government, defence, research and industrial
            partners.
          </p>
          <p className="text-meta pt-2 uppercase tracking-[0.1em]">
            MN-01 · Amsterdam · Independent
          </p>
        </div>
      </div>
    </section>
  );
}
