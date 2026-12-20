import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Authentication");

export default function CallbackLayout({ children }: { children: ReactNode }) {
  return children;
}
