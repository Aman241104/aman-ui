import type { JSX } from "react";

export interface LeanLettersProps {
  /** The word. */
  text: string;
  /** How far the pointer is felt, in pixels. Default: 220. */
  reach?: number;
  className?: string;
}

export default function LeanLetters(props: LeanLettersProps): JSX.Element;
