'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { EmployeeCard } from '@/components/EmployeeCard';
import { Pagination } from '@/components/Pagination';
import { useEmployees } from '@/hooks/useEmployees';
import { useCountries } from '@/hooks/useCountries';
import { EmployeeFilters } from '@/types/employee';
import { UI_TEXT } from '@/constants/app.constants';

export default function EmployeesPage() {
  const [page, setPage] = useState(1);
  const [searchValue, setSearchValue] = useState('');
  const [filters, setFilters] = useState<EmployeeFilters>({});

  const { data, isLoading, error } = useEmployees(
    { page, limit: 12 },
    {
      search: searchValue || undefined,
      ...filters,
    }
  );
  const { data: countries } = useCountries();

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    setPage(1); // Reset to first page when searching
  };

  const handleFiltersChange = (newFilters: EmployeeFilters) => {
    // Only reset page if filters actually changed
    const filtersChanged = JSON.stringify(filters) !== JSON.stringify(newFilters);

    setFilters(newFilters);

    if (filtersChanged) {
      setPage(1); // Reset to first page only when filters actually change
    }
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        searchValue={searchValue}
        onSearchChange={handleSearchChange}
        filters={filters}
        onFiltersChange={handleFiltersChange}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading && (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <p className="text-red-600">{UI_TEXT.MESSAGES.ERROR_LOADING}</p>
          </div>
        )}

        {!isLoading && !error && (!data || data?.employees.length === 0) && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">{UI_TEXT.MESSAGES.NO_EMPLOYEES_FOUND}</p>
            {(searchValue || Object.values(filters).some(v => v)) && (
              <p className="text-gray-400 mt-2">{UI_TEXT.MESSAGES.ADJUST_SEARCH_FILTERS}</p>
            )}
          </div>
        )}

        {!isLoading && !error && data && data.employees.length > 0 && (
          <>
            <div className="mb-6">
              <p className="text-gray-600">
                Showing {data.employees.length} of {data.total} employees
                {data.totalPages > 1 && ` (Page ${data.page} of ${data.totalPages})`}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.employees.map((employee) => (
                <EmployeeCard key={employee.id} employee={employee} countries={countries} />
              ))}
            </div>

            <Pagination
              currentPage={data.page}
              totalPages={data.totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </main>
    </div>
  );
}