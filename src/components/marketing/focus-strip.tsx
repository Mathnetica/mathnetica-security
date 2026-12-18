import { focusAreas } from "@/config/navigation";

/** Compact technical domain strip — Halden partner-bar rhythm */
export function FocusStrip() {
  return (
    <section className="border-b border-border bg-header">
      <div className="flex flex-col lg:flex-row">
        <div className="flex shrink-0 items-center border-b border-border px-5 py-4 sm:px-7 lg:w-44 lg:border-r lg:border-b-0 lg:px-8">
          <p className="text-label">Focus</p>
        </div>
        <div className="flex flex-1 flex-wrap">
          {focusAreas.map((area, index) => (
            <div
              key={area}
              className={`flex flex-1 items-center px-5 py-4 sm:min-w-[9rem] ${
                index < focusAreas.length - 1
                  ? "border-b border-border sm:border-b-0 sm:border-r"
                  : ""
              }`}
            >
              <span className="font-display text-[0.875rem] tracking-[-0.01em] text-foreground">
                {area}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
