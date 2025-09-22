'use client';

import { useState, useEffect } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '@/components/icons';
import { useCountries } from '@/hooks/useCountries';
import { EmployeeFilters } from '@/types/employee';
import { GENDER_OPTIONS, UI_TEXT } from '@/constants/app.constants';

interface SearchAndFiltersProps {
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  filters?: EmployeeFilters;
  onFiltersChange?: (filters: EmployeeFilters) => void;
}

export function SearchAndFilters({
  searchValue = '',
  onSearchChange,
  filters = {},
  onFiltersChange,
}: SearchAndFiltersProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [localSearchValue, setLocalSearchValue] = useState(searchValue);
  const [localFilters, setLocalFilters] = useState(filters);
  const { data: countries, isLoading: countriesLoading } = useCountries();

  // Debounced search effect - 500ms delay
  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      // Only call parent if search value actually changed
      if (searchValue !== localSearchValue) {
        onSearchChange?.(localSearchValue);
      }
    }, 500);

    // Clear timeout if user types again before delay completes
    return () => clearTimeout(debounceTimer);
  }, [localSearchValue, onSearchChange, searchValue]);

  // Debounced filters effect - 500ms delay
  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      // Only call parent if filters actually changed
      if (JSON.stringify(filters) !== JSON.stringify(localFilters)) {
        onFiltersChange?.(localFilters);
      }
    }, 500);
    // Clear timeout if user changes filters again before delay completes
    return () => clearTimeout(debounceTimer);
  }, [localFilters, onFiltersChange, filters]);

  const handleSearchChange = (value: string) => {
    setLocalSearchValue(value);
    // API call will be debounced via useEffect above
  };

  const handleFilterChange = (key: keyof EmployeeFilters, value: string) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    // API call will be debounced via useEffect above
  };

  return (
    <div className="w-full relative">
      {/* Search bar and Filters button - always visible */}
      <div className="flex items-center space-x-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search employees by name, email, or phone..."
            value={localSearchValue}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center space-x-2 px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
        >
          <span>Filters</span>
          {showFilters ? (
            <ChevronUpIcon className="h-4 w-4" />
          ) : (
            <ChevronDownIcon className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Filters panel - overlays on top */}
      {showFilters && (
        <div className="absolute top-full left-0 right-0 mt-2 p-4 bg-white rounded-md border shadow-lg z-50">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gender
              </label>
              <select
                value={localFilters.gender || ''}
                onChange={(e) => handleFilterChange('gender', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">{UI_TEXT.LABELS.ALL}</option>
                {GENDER_OPTIONS.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Country
              </label>
              <select
                value={localFilters.country || ''}
                onChange={(e) => handleFilterChange('country', e.target.value)}
                disabled={countriesLoading}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
              >
                <option value="">All Countries</option>
                {countries?.map((country) => (
                  <option key={country.code} value={country.code}>
                    {country.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                City
              </label>
              <input
                type="text"
                placeholder="e.g. New York"
                value={localFilters.city || ''}
                onChange={(e) => handleFilterChange('city', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

          </div>
        </div>
      )}
    </div>
  );
}