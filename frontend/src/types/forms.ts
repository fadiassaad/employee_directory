import { EmployeeGender, EmployeeTitle } from '@/constants/app.constants';

export interface EmployeeFormData {
  gender: EmployeeGender;
  title?: EmployeeTitle;
  firstName: string;
  lastName: string;
  city?: string;
  country?: string;
  email: string;
  dob?: string;
  phone?: string;
}