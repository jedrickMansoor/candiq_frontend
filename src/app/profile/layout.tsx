import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Profile");

export default function ProfileLayout({ children }: { children: ReactNode }) {
  return children;
}
