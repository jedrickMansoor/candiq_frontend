import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Feature Not Available");

export default function NotAvailableLayout({ children }: { children: ReactNode }) {
  return children;
}
