import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Profile Picture");

export default function ProfilePictureLayout({ children }: { children: ReactNode }) {
  return children;
}
