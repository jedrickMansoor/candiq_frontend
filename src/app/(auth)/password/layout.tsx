import type { ReactNode } from "react";
import { sectionMetadata } from "@/app/page-metadata";

export const metadata = sectionMetadata("Forgot Password");

export default function PasswordLayout({ children }: { children: ReactNode }) {
  return children;
}
