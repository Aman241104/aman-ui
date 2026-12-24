import type { JSX, ReactNode } from "react";

export interface TearOffTabsProps {
  /** Heading of the flyer. */
  title?: string;
  /** Text under the heading. */
  children?: ReactNode;
  /** Phone number or short address on every strip. */
  label: string;
  /** Where the number leads: tel:, mailto: or a page. */
  href: string;
  /** Number of strips. Narrow boxes show five. Default: 7. */
  count?: number;
  /** Called when a strip is torn. */
  onTear?: (index: number) => void;
  className?: string;
}

export default function TearOffTabs(props: TearOffTabsProps): JSX.Element;
