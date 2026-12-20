import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Candidates");

export default function CandidatesLayout({ children }: { children: ReactNode }) {
  return children;
}
