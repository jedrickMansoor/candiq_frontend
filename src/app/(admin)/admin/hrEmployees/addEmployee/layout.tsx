import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Add HR Employee");

export default function AddEmployeeLayout({ children }: { children: ReactNode }) {
  return children;
}
