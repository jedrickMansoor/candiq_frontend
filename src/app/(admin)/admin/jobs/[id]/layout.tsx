import type { ReactNode } from "react";
import { sectionMetadata } from "@/app/page-metadata";

export const metadata = sectionMetadata("Job Details");

export default function JobDetailsLayout({ children }: { children: ReactNode }) {
  return children;
}
