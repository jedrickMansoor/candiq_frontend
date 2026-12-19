"use client";

import { type ReactNode } from "react";
import { MoreHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface DropdownAction {
  label: string;
  icon?: ReactNode;
  onClick: () => void;
  variant?: "default" | "destructive";
  separatorBefore?: boolean;
  headingBefore?: string;
  disabled?: boolean;
}

interface IconOptionDropdownProps {
  actions: DropdownAction[];
  ariaLabel?: string;
}

export default function IconOptionDropdown({
  actions,
  ariaLabel = "Open actions",
}: IconOptionDropdownProps) {
  const renderAction = (action: DropdownAction, index: number) => (
    <DropdownMenuItem
      key={`${action.label}-${index}`}
      disabled={action.disabled}
      variant={action.variant ?? "default"}
      onClick={action.onClick}
    >
      {action.icon}
      {action.label}
    </DropdownMenuItem>
  );

  const menuItems: ReactNode[] = [];
  let index = 0;

  while (index < actions.length) {
    const action = actions[index];

    if (action.separatorBefore) {
      menuItems.push(<DropdownMenuSeparator key={`separator-${index}`} />);
    }

    if (action.headingBefore) {
      const startIndex = index;
      const groupedActions = [action];
      index += 1;

      while (
        index < actions.length &&
        !actions[index].separatorBefore &&
        !actions[index].headingBefore
      ) {
        groupedActions.push(actions[index]);
        index += 1;
      }

      menuItems.push(
        <DropdownMenuGroup key={`${action.headingBefore}-${startIndex}`}>
          <DropdownMenuLabel>{action.headingBefore}</DropdownMenuLabel>
          {groupedActions.map((groupedAction, groupIndex) =>
            renderAction(groupedAction, startIndex + groupIndex),
          )}
        </DropdownMenuGroup>,
      );
      continue;
    }

    menuItems.push(renderAction(action, index));
    index += 1;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={ariaLabel}
          >
            <MoreHorizontal aria-hidden="true" size={20} />
          </Button>
        }
      />

      <DropdownMenuContent align="end" className="w-48">
        {menuItems}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
