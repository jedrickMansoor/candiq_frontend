import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Add Job");

export default function AddJobLayout({ children }: { children: ReactNode }) {
  return children;
}
