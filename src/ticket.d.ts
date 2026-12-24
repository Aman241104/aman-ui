import type { JSX } from "react";

export interface TicketProps {
  /** The big line. */
  title: string;
  /** Printed on the stub; the bars are made from it. */
  code: string;
  /** Small line above the title. */
  kicker?: string;
  /** Gate, seat, date. Default: []. */
  details?: [label: string, value: string][];
  /** Top of the stub. Default: "Admit one". */
  stub?: string;
  className?: string;
}

export default function Ticket(props: TicketProps): JSX.Element;
