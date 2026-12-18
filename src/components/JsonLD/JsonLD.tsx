"use client";

import type JsonLDProps from "./JsonLDProps";
import { type Thing } from "schema-dts";

export default function JsonLD<T extends Thing>(props: JsonLDProps<T>) {
  return (
    <script
      id={props.id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(props.jsonLD) }}
    />
  );
}
