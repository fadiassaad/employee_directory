import { EmployeeGender, EmployeeTitle } from '@/constants/app.constants';

export interface Employee {
  id?: string;
  gender: EmployeeGender;
  title?: EmployeeTitle;
  firstName: string;
  lastName: string;
  city?: string;
  country?: string;
  email: string;
  dob?: string;
  phone?: string;
  picture?: string;
}

export interface EmployeeListResponse {
  employees: Employee[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface EmployeeFilters {
  search?: string;
  gender?: EmployeeGender | '';
  country?: string;
  city?: string;
}

export interface EmployeePagination {
  page: number;
  limit: number;
}