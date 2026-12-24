import type { JSX } from "react";

export interface SwatchFanProps {
  /** Three to eight. value is the code printed on the strip. */
  options: { value: string; label: string; color: string }[];
  /** Set it to control the choice yourself. Default: first option. */
  value?: string;
  /** Called with the new value. */
  onChange?: (value: string) => void;
  /** Field name inside a form. Default: generated. */
  name?: string;
  /** Name of the group. */
  legend?: string;
  className?: string;
}

export default function SwatchFan(props: SwatchFanProps): JSX.Element;
