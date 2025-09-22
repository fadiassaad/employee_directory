import { Employee, EmployeeFilters, EmployeeListResponse, EmployeePagination } from '@/types/employee';
import { Country } from '@/types/country';

export interface EmployeeService {
  getEmployees(
    pagination: EmployeePagination,
    filters?: EmployeeFilters
  ): Promise<EmployeeListResponse>;

  getEmployee(id: string): Promise<Employee>;

  createEmployee(employee: Omit<Employee, 'id'>, picture?: File): Promise<Employee>;

  updateEmployee(id: string, employee: Partial<Employee>, picture?: File): Promise<Employee>;

  deleteEmployee(id: string): Promise<void>;
}

export interface CountryService {
  getCountries(): Promise<Country[]>;
}