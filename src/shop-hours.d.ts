import type { JSX } from "react";

export interface ShopHoursProps {
  /** 24-hour times, several ranges a day. A missing day is closed. A range may pass midnight. */
  hours: Partial<Record<"mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun", [from: string, to: string][]>>;
  /** The shop's IANA time zone. */
  timeZone: string;
  /** Dates closed all day, as YYYY-MM-DD. Default: []. */
  closed?: string[];
  className?: string;
}

export default function ShopHours(props: ShopHoursProps): JSX.Element;
