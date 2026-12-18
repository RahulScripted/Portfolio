import type { ReactNode } from "react";

export type BookingContact = {
  name: string;
  email: string;
};

export type BookingCardProps = {
  title?: string;
  description?: ReactNode;
  duration?: number;
  startDate?: Date;
  getTimes?: (day: Date) => string[];
  defaultTime?: string;
  onConfirm?: (start: Date, contact: BookingContact) => void | Promise<void>;
  accent?: string;
  className?: string;
};

export type BookingState = "picking" | "booking" | "booked" | "failed";
