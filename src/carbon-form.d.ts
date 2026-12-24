import type { JSX } from "react";

export interface CarbonFormProps {
  /** The lines of the form. type can be any input type, textarea or select. */
  fields: { name: string; label: string; type?: string; options?: (string | { value: string; label: string })[]; required?: boolean; placeholder?: string; autoComplete?: string }[];
  /** May be async. If it throws, the form stays, keeps the text and shows the message. */
  onSubmit?: (values: Record<string, FormDataEntryValue>) => unknown;
  /** Head of the form. */
  title?: string;
  /** Printed top right on both sheets. */
  number?: string;
  /** Text of the button. Default: "Send". */
  submitLabel?: string;
  className?: string;
}

export default function CarbonForm(props: CarbonFormProps): JSX.Element;
