import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Edit Job");

export default function EditJobLayout({ children }: { children: ReactNode }) {
  return children;
}
