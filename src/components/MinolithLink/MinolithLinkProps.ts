/* eslint-disable @typescript-eslint/no-empty-object-type */
import type { LinkProps } from "react-minolith";

export default interface MinolithLinkProps<
  BaseComponentColorNameType extends string,
> extends Omit<LinkProps<BaseComponentColorNameType>, "as"> {}
