import type { JSX } from "react";

export interface InkThemeToggleProps {
  /** The current theme. */
  dark: boolean;
  /** Called while the ink covers the screen. Apply the theme here. */
  onChange: (dark: boolean) => void;
  /** Ink when going dark: your dark background. Default: "#0c0c0e". */
  darkColor?: string;
  /** Ink when going light: your light background. Default: "#f2f0eb". */
  lightColor?: string;
  /** The leading rim. Default: "#ff2e1f". */
  edgeColor?: string;
  className?: string;
}

export default function InkThemeToggle(props: InkThemeToggleProps): JSX.Element;
