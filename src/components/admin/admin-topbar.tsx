"use client";

import {
  ChevronDown,
  LogOut,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { NotificationDrawer } from "@/components/admin/notification-drawer";
import { Avatar } from "@/components/shared/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLogoutAction } from "@/hooks/mutations/auth.mutations";
import { useAuthStore } from "@/stores/ui/authStore";

export default function AdminTopbar({
  onToggleSidebar,
  sidebarCollapsed,
  onToggleMobileNav,
}: {
  onToggleSidebar: () => void;
  sidebarCollapsed: boolean;
  onToggleMobileNav?: () => void;
}) {
  const user = useAuthStore((state) => state.user);
  const { logout, isPending } = useLogoutAction();
  const name = user?.profile?.fullName || "User";

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    window.localStorage.setItem("admin-theme", isDark ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-4 bg-surface-muted px-4 sm:px-8">
      {onToggleMobileNav && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Open navigation menu"
          onClick={onToggleMobileNav}
        >
          <Menu aria-hidden="true" />
        </Button>
      )}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="hidden md:inline-flex"
        aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        aria-pressed={!sidebarCollapsed}
        onClick={onToggleSidebar}
      >
        {sidebarCollapsed ? (
          <PanelLeftOpen aria-hidden="true" />
        ) : (
          <PanelLeftClose aria-hidden="true" />
        )}
      </Button>
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Toggle theme"
          onClick={toggleTheme}
        >
          <Moon aria-hidden="true" />
        </Button>

        <NotificationDrawer />

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                aria-label="Open profile menu"
                className="h-10 gap-2 px-2"
              >
                <Avatar
                  name={name}
                  imageUrl={user?.profile?.profilePicture}
                  size={32}
                  themeColor="gray"
                />
                <ChevronDown aria-hidden="true" className="size-4 text-text-muted" />
              </Button>
            }
          />
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>
                <span className="block truncate font-semibold text-text-primary">{name}</span>
                <span className="block truncate text-xs text-text-muted">{user?.email}</span>
              </DropdownMenuLabel>
              <DropdownMenuItem render={<Link href="/profile" />}>
                <UserRound aria-hidden="true" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem render={<Link href="/settings" />}>
                <Settings aria-hidden="true" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem
                variant="destructive"
                disabled={isPending}
                onClick={() => void logout()}
              >
                <LogOut aria-hidden="true" />
                {isPending ? "Logging out..." : "Logout"}
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
