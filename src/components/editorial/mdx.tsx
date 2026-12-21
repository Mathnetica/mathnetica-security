import { MDXRemote } from "next-mdx-remote/rsc";
import { CryptographicControlPlaneDiagram } from "@/components/editorial/cryptographic-control-plane-diagram";
import { CryptographicDebtDiagram } from "@/components/editorial/cryptographic-debt-diagram";
import { QuantumAgilityDiagram } from "@/components/editorial/quantum-agility-diagram";

const components = {
  CryptographicControlPlaneDiagram,
  CryptographicDebtDiagram,
  QuantumAgilityDiagram,
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="text-display mt-12 mb-4 text-2xl tracking-tight" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="mt-8 mb-3 text-lg font-medium tracking-tight" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="mb-5 text-muted" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="mb-5 list-disc space-y-2 pl-5 text-muted" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="mb-5 list-decimal space-y-2 pl-5 text-muted" {...props} />
  ),
  figure: (props: React.HTMLAttributes<HTMLElement>) => (
    <figure className="my-10" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="text-primary underline underline-offset-4" {...props} />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code
      className="rounded-sm bg-muted-green/30 px-1.5 py-0.5 font-mono text-sm text-foreground"
      {...props}
    />
  ),
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre
      className="mb-6 overflow-x-auto rounded-md border border-border bg-surface p-4 font-mono text-sm"
      {...props}
    />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-medium text-foreground" {...props} />
  ),
};

export function MdxContent({ source }: { source: string }) {
  return <MDXRemote source={source} components={components} />;
}
