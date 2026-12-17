import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#6B7280]">
        <li>
          <Link to="/" className="hover:text-[#1C1F26] transition-colors">
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-[#D5DAE3]" aria-hidden="true" />
            {item.to && idx < items.length - 1 ? (
              <Link to={item.to} className="hover:text-[#1C1F26] transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-[#1C1F26] font-medium" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
