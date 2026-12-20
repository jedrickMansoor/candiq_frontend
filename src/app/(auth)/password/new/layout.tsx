import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Set New Password");

export default function NewPasswordLayout({ children }: { children: ReactNode }) {
  return children;
}
