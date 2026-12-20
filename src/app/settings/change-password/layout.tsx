import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Change Password");

export default function ChangePasswordLayout({ children }: { children: ReactNode }) {
  return children;
}
