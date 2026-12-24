import type { JSX } from "react";

export interface SplitFlapProps {
  /** Shown in capitals. Screen readers get it as written. */
  text: string;
  /** Fixed number of cells, padded or cut. Default: text length. */
  length?: number;
  /** Delay between cells in ms. Default: 40. */
  stagger?: number;
  className?: string;
}

export default function SplitFlap(props: SplitFlapProps): JSX.Element;
