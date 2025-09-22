'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SearchAndFilters } from './SearchAndFilters';
import { EmployeeFilters } from '@/types/employee';
import { UI_TEXT } from '@/constants/app.constants';

interface HeaderProps {
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  filters?: EmployeeFilters;
  onFiltersChange?: (filters: EmployeeFilters) => void;
}

export function Header({ searchValue, onSearchChange, filters, onFiltersChange }: HeaderProps) {
  const pathname = usePathname();
  const isHomePage = pathname === '/employees' || pathname === '/';

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation row */}
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-6">
            <h1 className="text-xl font-semibold text-gray-900">
              {UI_TEXT.APP_TITLE}
            </h1>

            {/* Add New Employee button next to title */}
            {isHomePage && (
              <Link
                href="/employees/new"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap"
              >
                {UI_TEXT.BUTTONS.ADD_NEW_EMPLOYEE}
              </Link>
            )}

            {!isHomePage && (
              <Link
                href="/employees"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Home
              </Link>
            )}
          </div>

          {/* Search and filters on the right */}
          {isHomePage && (
            <div className="flex-1 max-w-2xl ml-8">
              <SearchAndFilters
                searchValue={searchValue}
                onSearchChange={onSearchChange}
                filters={filters}
                onFiltersChange={onFiltersChange}
              />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}