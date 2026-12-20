import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Basic Details");

export default function BasicDetailsLayout({ children }: { children: ReactNode }) {
  return children;
}
