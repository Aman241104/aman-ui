import type { JSX, ReactNode } from "react";

export interface FoldOutProps {
  /** Questions and answers. */
  items: { q: string; a: ReactNode }[];
  className?: string;
}

export default function FoldOut(props: FoldOutProps): JSX.Element;
