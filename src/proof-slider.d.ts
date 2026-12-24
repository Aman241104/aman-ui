import type { JSX, ReactNode } from "react";

export interface ProofSliderProps {
  /** An img, picture or svg. */
  before: ReactNode;
  /** Same proportions as before. */
  after: ReactNode;
  /** Tag on the left. Default: "Before". */
  beforeLabel?: string;
  /** Tag on the right. Default: "After". */
  afterLabel?: string;
  /** First position in percent. Default: 50. */
  start?: number;
  /** Name of the slider for screen readers. Default: "Compare before and after". */
  label?: string;
  className?: string;
}

export default function ProofSlider(props: ProofSliderProps): JSX.Element;
