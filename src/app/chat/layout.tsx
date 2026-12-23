import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Chat");

export default function ChatLayout({ children }: { children: ReactNode }) {
  return children;
}
