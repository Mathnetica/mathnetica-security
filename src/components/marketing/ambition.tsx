import { SectionIndex } from "@/components/ui/figure-meta";

export function Ambition() {
  return (
    <section className="border-b border-border bg-muted-green/10">
      <div className="container-site grid gap-8 py-12 lg:grid-cols-12 lg:gap-10 lg:py-14">
        <div className="lg:col-span-5">
          <SectionIndex index="02" label="Ambition" className="mb-5" />
          <h2 className="text-display max-w-[16ch] text-[clamp(1.85rem,3.2vw,2.75rem)]">
            A European capital for the science of security.
          </h2>
        </div>
        <div className="space-y-5 text-body lg:col-span-6 lg:col-start-7">
          <p>
            Our ambition is to help establish Amsterdam as a leading European
            centre for cybersecurity research, quantum security and advanced
            security engineering.
          </p>
          <p>
            By connecting scientific research, open innovation and strategic
            partnerships, Mathnetica aims to contribute to Europe&apos;s
            technological sovereignty and long-term digital resilience.
          </p>
        </div>
      </div>
    </section>
  );
}
