import type { ReactNode } from "react";
import { sectionMetadata } from "@/app/page-metadata";

export const metadata = sectionMetadata("HR Employees");

export default function HrEmployeesLayout({ children }: { children: ReactNode }) {
  return children;
}
