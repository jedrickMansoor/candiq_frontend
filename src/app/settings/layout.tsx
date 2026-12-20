import type { ReactNode } from "react";
import { sectionMetadata } from "@/app/page-metadata";

export const metadata = sectionMetadata("Settings");

export default function SettingsLayout({ children }: { children: ReactNode }) {
  return children;
}
