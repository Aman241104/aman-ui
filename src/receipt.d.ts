import type { JSX } from "react";

export interface ReceiptProps {
  /** Header line. */
  title: string;
  /** The rows. Names must be unique. */
  lines: [name: string, amount: string][];
  /** Bold row under a dashed rule. */
  total?: string;
  /** Centred last line. */
  footer?: string;
  className?: string;
}

export default function Receipt(props: ReceiptProps): JSX.Element;
