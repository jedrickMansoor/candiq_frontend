import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Admin Dashboard");

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return children;
}
