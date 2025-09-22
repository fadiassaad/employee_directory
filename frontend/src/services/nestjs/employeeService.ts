import apiClient from '@/lib/apiClient';
import { Employee, EmployeeFilters, EmployeeListResponse, EmployeePagination } from '@/types/employee';
import { EmployeeService } from '@/services/types';

// Helper functions for mapping
const toDomain = (employee: Record<string, unknown>): Employee => {
  const { _id, ...rest } = employee;
  return { id: _id as string, ...rest } as Employee;
};

const toDomainList = (data: Record<string, unknown>): EmployeeListResponse => ({
  employees: (data.employees as Record<string, unknown>[]).map(toDomain),
  total: data.total as number,
  page: data.page as number,
  limit: data.limit as number,
  totalPages: data.totalPages as number
});

export class NestJSEmployeeService implements EmployeeService {
  async getEmployees(
    pagination: EmployeePagination,
    filters?: EmployeeFilters
  ): Promise<EmployeeListResponse> {
    const params = new URLSearchParams({
      page: pagination.page.toString(),
      limit: pagination.limit.toString(),
    });

    if (filters?.search) params.append('search', filters.search);
    if (filters?.gender) params.append('gender', filters.gender);
    if (filters?.country) params.append('country', filters.country);
    if (filters?.city) params.append('city', filters.city);

    const response = await apiClient.get(`/employees?${params.toString()}`);
    return toDomainList(response.data);
  }

  async getEmployee(id: string): Promise<Employee> {
    const response = await apiClient.get(`/employees/${id}`);
    return toDomain(response.data);
  }

  async createEmployee(employee: Omit<Employee, 'id'>, picture?: File): Promise<Employee> {
    const formData = new FormData();

    Object.entries(employee).forEach(([key, value]) => {
      // Only append if value is not undefined, null, or empty string
      if (value) {
        // Convert date to ISO 8601 format if it's the dob field
        if (key === 'dob' && typeof value === 'string') {
          // If it's in YYYY-MM-DD format, convert to ISO 8601
          if (value.match(/^\d{4}-\d{2}-\d{2}$/)) {
            formData.append(key, new Date(value + 'T00:00:00.000Z').toISOString());
          } else {
            formData.append(key, value);
          }
        } else {
          formData.append(key, value.toString());
        }
      }
    });

    if (picture) {
      formData.append('picture', picture);
    }

    const response = await apiClient.post('/employees', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    return toDomain(response.data);
  }

  async updateEmployee(id: string, employee: Partial<Employee>, picture?: File): Promise<Employee> {
    const formData = new FormData();

    Object.entries(employee).forEach(([key, value]) => {
      // Only append if value is not undefined, null, or empty string
      if (value !== undefined && value !== null && value !== '') {
        // Convert date to ISO 8601 format if it's the dob field
        if (key === 'dob' && typeof value === 'string') {
          // If it's in YYYY-MM-DD format, convert to ISO 8601
          if (value.match(/^\d{4}-\d{2}-\d{2}$/)) {
            formData.append(key, new Date(value + 'T00:00:00.000Z').toISOString());
          } else {
            formData.append(key, value);
          }
        } else {
          formData.append(key, value.toString());
        }
      }
    });

    if (picture) {
      formData.append('picture', picture);
    }

    const response = await apiClient.put(`/employees/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    return toDomain(response.data);
  }

  async deleteEmployee(id: string): Promise<void> {
    await apiClient.delete(`/employees/${id}`);
  }
}
