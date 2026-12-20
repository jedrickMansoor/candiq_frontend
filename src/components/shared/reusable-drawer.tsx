'use client';

import type { ReactElement, ReactNode } from 'react';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';

interface ReusableDrawerProps {
  trigger: ReactElement;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  closeText?: string;
  className?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function ReusableDrawer({
  trigger,
  title,
  description,
  children,
  footer,
  closeText = 'Close',
  className,
  open,
  onOpenChange,
}: ReusableDrawerProps) {
  return (
    <Drawer
      modal={false}
      disablePointerDismissal
      swipeDirection="right"
      open={open}
      onOpenChange={onOpenChange}
    >
      <DrawerTrigger render={trigger} />
      <DrawerContent className={className}>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
          {description && <DrawerDescription>{description}</DrawerDescription>}
        </DrawerHeader>
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4">
          {children}
        </div>
        {footer !== undefined ? (
          <DrawerFooter>{footer}</DrawerFooter>
        ) : (
          <DrawerFooter>
            <DrawerClose render={<Button variant="outline" />}>
              {closeText}
            </DrawerClose>
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  );
}
