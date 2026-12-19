import HrShell from '@/components/hr/hr-shell';

export default function HrLayout({ children }: { children: React.ReactNode }) {
  return <HrShell>{children}</HrShell>;
}
