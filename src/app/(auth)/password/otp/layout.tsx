import type { ReactNode } from "react";
import { pageMetadata } from "@/app/page-metadata";

export const metadata = pageMetadata("Verify OTP");

export default function OtpLayout({ children }: { children: ReactNode }) {
  return children;
}
