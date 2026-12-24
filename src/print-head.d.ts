import type { JSX } from "react";

export interface PrintHeadProps {
  /** Which elements are sections. The label comes from data-label. Default: "[data-label]". */
  selector?: string;
  /** Pixels per counted line. Default: 22. */
  lineHeight?: number;
  className?: string;
}

export default function PrintHead(props: PrintHeadProps): JSX.Element;
