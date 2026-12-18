"use client";

import ShikiHighlighter from "react-shiki";
import type ShikiRendererProps from "./ShikiRendererProps";
import { createCssVariablesTheme } from "shiki/core";
import { transformerColorizedBrackets } from "@shikijs/colorized-brackets";
import {
  transformerNotationDiff,
  transformerRenderIndentGuides,
} from "@shikijs/transformers";

const myTheme = createCssVariablesTheme({
  name: "css-variables",
  variablePrefix: "--shiki-",
  variableDefaults: {},
  fontStyle: true,
});

export default function ShikiRenderer(props: ShikiRendererProps) {
  const language = props.language || "text";

  return (
    <ShikiHighlighter
      language={language}
      theme={myTheme}
      showLineNumbers={props.showLineNumbers}
      transformers={[
        transformerNotationDiff({
          matchAlgorithm: "v3",
        }),
        transformerRenderIndentGuides(),
        transformerColorizedBrackets(),
      ]}
    >
      {props.code}
    </ShikiHighlighter>
  );
}
