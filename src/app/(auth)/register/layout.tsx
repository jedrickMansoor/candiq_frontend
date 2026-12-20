import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Sign Up");

export default function RegisterLayout({ children }: { children: ReactNode }) {
  return children;
}
