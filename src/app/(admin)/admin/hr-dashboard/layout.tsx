import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("HR Dashboard");

export default function HrDashboardLayout({ children }: { children: ReactNode }) {
  return children;
}
