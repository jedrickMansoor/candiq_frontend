'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  UserCheck, 
  Settings, 
  CalendarDays,
  ChevronDown,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';
import { Avatar } from '@/components/shared/avatar';
import { useAuthStore } from '@/stores/ui/authStore';

const adminNavItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/hrEmployees', label: 'Employees', icon: UserCheck },
  { href: '/admin/jobs', label: 'Jobs', icon: Briefcase },
  { href: '/admin/candidates', label: 'Candidates', icon: Users },
  { href: '/admin/interviews', label: 'Interviews', icon: CalendarDays },
  { href: '/chat', label: 'Chat', icon: MessageCircle },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function AdminSidebar({
  collapsed,
  mobile = false,
  mobileOpen = false,
  onNavigate,
}: {
  collapsed: boolean;
  mobile?: boolean;
  mobileOpen?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const [isRecruitmentExpanded, setIsRecruitmentExpanded] = useState(true);
  const user = useAuthStore((state) => state.user);
  const name = user?.profile?.fullName || 'User';
  const showRecruitmentItems = collapsed || isRecruitmentExpanded;
  const recruitmentItems = adminNavItems.filter((item) =>
    ['/admin/jobs', '/admin/candidates', '/admin/interviews'].includes(item.href),
  );
  const otherNavItems = adminNavItems.filter((item) =>
    !['/admin/jobs', '/admin/candidates', '/admin/interviews'].includes(item.href),
  );
  const chatNavItem = otherNavItems.find((item) => item.href === '/chat');

  const renderNavItem = (item: (typeof adminNavItems)[number]) => {
    const Icon = item.icon;
    const isActive = pathname === item.href;

    return (
      <li
        key={item.href}
        className={item.href === '/settings' ? 'mt-1 border-t border-brand-secondary-dim pt-1' : undefined}
      >
        <Link
          href={item.href}
          onClick={onNavigate}
          aria-label={item.label}
          title={item.label}
          className={`flex items-center ${collapsed ? 'justify-center px-0' : 'gap-3 px-4'} rounded-lg py-1.5 text-sm transition-colors ${
            isActive
              ? 'bg-primary text-white'
              : 'text-gray-300 hover:bg-brand-secondary-dim hover:text-white'
          }`}
        >
          <Icon className="h-4 w-4 shrink-0" />
          {!collapsed && <span>{item.label}</span>}
        </Link>
      </li>
    );
  };

  return (
    <aside
      aria-hidden={mobile ? !mobileOpen : undefined}
      inert={mobile ? !mobileOpen : undefined}
      className={
        mobile
          ? `fixed inset-y-0 left-0 z-50 flex h-screen w-[80vw] max-w-sm flex-col bg-brand-secondary text-white transition-transform duration-300 ease-in-out md:hidden ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`
          : `sticky top-0 hidden h-screen shrink-0 flex-col bg-brand-secondary text-white transition-[width] duration-300 ease-in-out md:flex ${collapsed ? 'w-16' : 'w-56'}`
      }
    >
      <div className={`flex items-center gap-3 border-b border-brand-secondary-dim p-4 ${collapsed ? 'justify-center' : 'md:p-6'}`}>
        <Image
          src={collapsed ? '/logo/l-bg-br.png' : '/logo/l-t-p.png'}
          alt="Candiq"
          width={collapsed ? 2000 : 1440}
          height={collapsed ? 2000 : 272}
          priority
          className={collapsed ? 'size-9 object-contain' : 'w-auto'}
          style={collapsed ? undefined : { height: '24px', width: 'auto' }}
        />
      </div>
      
      <nav className="flex-1 p-2 md:p-4">
        <ul className="space-y-2">
          {otherNavItems.slice(0, 2).map(renderNavItem)}
          {chatNavItem && renderNavItem(chatNavItem)}
          {!collapsed && <li>
            <button
              type="button"
              aria-expanded={isRecruitmentExpanded}
              aria-controls="admin-recruitment-nav"
              onClick={() => setIsRecruitmentExpanded((expanded) => !expanded)}
              className="flex w-full items-center justify-between rounded-lg px-4 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-wider text-gray-400 transition-colors hover:text-white"
            >
              <span>Recruitment</span>
              {isRecruitmentExpanded ? (
                <ChevronDown aria-hidden="true" className="size-3.5" />
              ) : (
                <ChevronRight aria-hidden="true" className="size-3.5" />
              )}
            </button>
          </li>}
          <li
            id="admin-recruitment-nav"
            aria-hidden={!showRecruitmentItems}
            inert={!showRecruitmentItems}
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
              showRecruitmentItems ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
            }`}
          >
            <div className="overflow-hidden">
              <ul className="space-y-2">
                {recruitmentItems.map(renderNavItem)}
              </ul>
            </div>
          </li>
          {otherNavItems
            .filter((item) => item.href !== '/chat')
            .slice(2)
            .map(renderNavItem)}
        </ul>
      </nav>

      <div className="border-t border-brand-secondary-dim p-2 md:p-4">
        <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : 'justify-start'}`}>
          <Avatar
            name={name}
            imageUrl={user?.profile?.profilePicture}
            size={36}
            themeColor="gray"
          />
          {!collapsed && <div className="min-w-0">
            <p className="truncate text-sm font-medium">{name}</p>
            <p className="truncate text-xs text-gray-300">{user?.email}</p>
          </div>}
        </div>
      </div>
    </aside>
  );
}
