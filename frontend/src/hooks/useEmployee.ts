import { useQuery } from '@tanstack/react-query';
import { employeeService } from '@/services';

export function useEmployee(id: string) {
  return useQuery({
    queryKey: ['employee', id],
    queryFn: () => employeeService.getEmployee(id),
    enabled: !!id,
  });
}