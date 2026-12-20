import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Interview Details");

export default function InterviewDetailsLayout({ children }: { children: ReactNode }) {
  return children;
}
