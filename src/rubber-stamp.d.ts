import type { JSX } from "react";

export interface RubberStampProps {
  /** The big word. */
  text: string;
  /** Small line under it. */
  sub?: string;
  /** Degrees. Default: -8. */
  tilt?: number;
  className?: string;
}

export default function RubberStamp(props: RubberStampProps): JSX.Element;
