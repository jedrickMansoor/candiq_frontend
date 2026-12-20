import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Activities");

export default function ActivitiesLayout({ children }: { children: ReactNode }) {
  return children;
}
