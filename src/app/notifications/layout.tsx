import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Notifications");

export default function NotificationsLayout({ children }: { children: ReactNode }) {
  return children;
}
