import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h1: (props) => <h1 className="mb-2 text-3xl font-semibold tracking-tight" {...props} />,
  h2: (props) => <h2 className="mt-8 mb-3 text-xl font-semibold" {...props} />,
  p: (props) => <p className="my-3 leading-7 text-foreground/80" {...props} />,
  ul: (props) => <ul className="my-3 list-disc space-y-1 pl-6 text-foreground/80" {...props} />,
  a: (props) => <a className="underline underline-offset-4" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
