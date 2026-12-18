"use client";

import Link from "next/link";
import { Link as MinoLink } from "react-minolith";
import type MinolithLinkProps from "./MinolithLinkProps";

export default function MinolithLink<BaseComponentColorNameType extends string>(
  props: MinolithLinkProps<BaseComponentColorNameType>,
) {
  return <MinoLink as={Link} {...props} />;
}
