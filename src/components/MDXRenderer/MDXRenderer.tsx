import { useMDXComponents } from "@/hooks/useMDXComponents";
import { SafeMdxRenderer, type MyRootContent } from "safe-mdx";
import { createMdxParser } from "safe-mdx/parse";
import type MDXRendererProps from "./MDXRendererProps";
import type { ReactNode } from "react";
import ShikiRenderer from "../ShikiRenderer";
import MermaidRenderer from "../MermaidRenderer";

function parseMetaString(str: string = ""): {
  [key: string]: string | true;
} {
  return Object.fromEntries(
    str.split(" ").reduce((acc: [string, string | true][], cur) => {
      const matched = cur.match(/^(\w+)(?:="([^"]+)")?$/);
      if (matched) {
        acc.push([matched[1], matched[2] ?? true]);
      }
      return acc;
    }, []),
  );
}

function renderNode(
  node: MyRootContent,
  transform: (node: MyRootContent) => ReactNode,
): ReactNode | undefined {
  if (node.type === "code") {
    const language = node.lang || "";
    const meta = node.meta ? parseMetaString(node.meta) : {};

    if (language === "mermaid") {
      return <MermaidRenderer code={node.value} />;
    }

    return (
      <div className="code-container">
        <figure className="code-figure">
          {meta.title ? (
            <figcaption className="code-title">{meta.title}</figcaption>
          ) : (
            <></>
          )}
          <div>
            <ShikiRenderer code={node.value} language={language} />
          </div>
        </figure>
      </div>
    );
  }
  return;
}

export default function MDXRenderer(props: MDXRendererProps) {
  const components = useMDXComponents();
  const parser = createMdxParser({});
  const ast = parser.parse(props.source);

  return (
    <SafeMdxRenderer
      components={components}
      markdown={props.source}
      mdast={ast}
      renderNode={renderNode}
    />
  );
}
