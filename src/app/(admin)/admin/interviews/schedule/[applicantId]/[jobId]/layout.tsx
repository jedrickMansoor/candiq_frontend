import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Schedule Interview");

export default function ScheduleInterviewLayout({ children }: { children: ReactNode }) {
  return children;
}
