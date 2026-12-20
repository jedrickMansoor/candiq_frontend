import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Edit HR Employee");

export default function EditEmployeeLayout({ children }: { children: ReactNode }) {
  return children;
}
