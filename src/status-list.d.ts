import type { JSX } from "react";

export interface StatusListProps {
  /** ms: a number is up, null is no answer, missing is still checking. */
  items: { name: string; host?: string; href?: string; ms?: number | null }[];
  /** Response time that fills the bar. Default: 900. */
  slow?: number;
  className?: string;
}

export default function StatusList(props: StatusListProps): JSX.Element;
