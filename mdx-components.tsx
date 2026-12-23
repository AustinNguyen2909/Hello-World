import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h1: (props) => <h1 className="mb-2 text-display" {...props} />,
  h2: (props) => <h2 className="mt-8 mb-3 text-tagline font-semibold" {...props} />,
  p: (props) => <p className="my-3 text-muted" {...props} />,
  ul: (props) => <ul className="my-3 list-disc space-y-1 pl-6 text-muted" {...props} />,
  a: (props) => <a className="text-link underline underline-offset-4" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
