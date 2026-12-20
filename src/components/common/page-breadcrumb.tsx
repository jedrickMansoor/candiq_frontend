import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function PageBreadcrumb({
  items,
}: {
  items: BreadcrumbItem[];
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-text-muted">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 && (
                <ChevronRight aria-hidden="true" className="size-4" />
              )}
              {item.href && !isCurrent ? (
                <Link
                  href={item.href}
                  className="flex items-center gap-1.5 transition-colors hover:text-primary"
                >
                  {item.label === 'Dashboard' && (
                    <Home aria-hidden="true" className="size-4" />
                  )}
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`flex items-center gap-1.5 ${
                    isCurrent ? 'font-medium text-text-primary' : ''
                  }`}
                >
                  {item.label === 'Dashboard' && (
                    <Home aria-hidden="true" className="size-4" />
                  )}
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
