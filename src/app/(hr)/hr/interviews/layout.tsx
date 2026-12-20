import type { ReactNode } from "react";
import { sectionMetadata } from "@/app/page-metadata";

export const metadata = sectionMetadata("Interviews");

export default function InterviewsLayout({ children }: { children: ReactNode }) {
  return children;
}
