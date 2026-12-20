import HrShell from '@/components/hr/hr-shell';
import { sectionMetadata } from '@/app/page-metadata';

export const metadata = sectionMetadata('HR');

export default function HrLayout({ children }: { children: React.ReactNode }) {
  return <HrShell>{children}</HrShell>;
}
