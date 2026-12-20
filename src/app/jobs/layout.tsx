import type { ReactNode } from "react";
import { sectionMetadata } from "@/app/page-metadata";

export const metadata = sectionMetadata("Jobs");

export default function JobsLayout({ children }: { children: ReactNode }) {
  return children;
}
