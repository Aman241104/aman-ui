import type { JSX } from "react";

export interface OdometerProps {
  /** The number to show. */
  value: number;
  /** Currency, decimals, units. Default: en-US grouping. */
  format?: (n: number) => string;
  /** Roll time in ms. Default: 900. */
  duration?: number;
  /** Delay between digits in ms, units first. Default: 60. */
  stagger?: number;
  className?: string;
}

export default function Odometer(props: OdometerProps): JSX.Element;
