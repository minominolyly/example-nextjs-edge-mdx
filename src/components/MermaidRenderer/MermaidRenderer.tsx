"use client";

import RenderMermaid from "react-x-mermaid";
import type MermaidRendererProps from "./MermaidRendererProps";

export default function MermaidRenderer(props: MermaidRendererProps) {
  return <RenderMermaid mermaidCode={props.code} />;
}
