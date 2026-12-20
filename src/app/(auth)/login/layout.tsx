import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Sign In");

export default function LoginLayout({ children }: { children: ReactNode }) {
  return children;
}
