"use client";

import Link from "next/link";
import { NavMenuItem } from "react-minolith";
import type NavMenuLinkItemProps from "./NavMenuLinkItemProps";

export default function NavMenuLinkItem(props: NavMenuLinkItemProps) {
  const assignedProps = { ...props };

  const assignedClassNames: string[] = [];

  if (props.className) {
    assignedClassNames.push(props.className);
  }

  return (
    <NavMenuItem
      {...assignedProps}
      as={Link}
      className={assignedClassNames.join(" ")}
    />
  );
}
