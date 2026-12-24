import type { JSX } from "react";

export interface PriceBreaksProps {
  /** From this quantity, this price each. */
  breaks: [from: number, each: number][];
  /** First quantity. Default: min. */
  start?: number;
  /** Smallest order. Default: 1. */
  min?: number;
  /** Largest order. Default: twice the last break. */
  max?: number;
  /** Order in steps of. Default: 1. */
  step?: number;
  /** What is counted. Default: "copies". */
  unit?: string;
  /** ISO code. Default: "USD". */
  currency?: string;
  /** How numbers are written. Default: "en-US". */
  locale?: string;
  className?: string;
}

export default function PriceBreaks(props: PriceBreaksProps): JSX.Element;
