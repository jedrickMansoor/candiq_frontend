import AdminShell from '@/components/admin/admin-shell';
import { sectionMetadata } from '@/app/page-metadata';

export const metadata = sectionMetadata('Admin');

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
