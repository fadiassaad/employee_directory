import { useQuery } from '@tanstack/react-query';
import { employeeService } from '@/services';
import { EmployeeFilters, EmployeePagination } from '@/types/employee';

export function useEmployees(
  pagination: EmployeePagination,
  filters: EmployeeFilters = {}
) {
  return useQuery({
    queryKey: ['employees', pagination, filters],
    queryFn: () => employeeService.getEmployees(pagination, filters),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}