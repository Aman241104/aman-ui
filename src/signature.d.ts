import type { JSX } from "react";

export interface SignatureProps {
  /** What gets written. */
  name: string;
  /** Writing time in ms. Default: 1200. */
  duration?: number;
  className?: string;
}

export default function Signature(props: SignatureProps): JSX.Element;
