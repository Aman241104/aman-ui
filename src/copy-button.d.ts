import type { JSX, ReactNode } from "react";

export interface CopyButtonProps {
  /** What lands on the clipboard. */
  value: string;
  /** What the button shows. Default: value. */
  children?: ReactNode;
  /** The tag on the right. Default: "Copy". */
  label?: string;
  className?: string;
}

export default function CopyButton(props: CopyButtonProps): JSX.Element;
