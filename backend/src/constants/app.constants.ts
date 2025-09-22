
// File Upload Constants
export const UPLOAD_CONFIG = {
  EMPLOYEES_DIR: './uploads/employees',
  EMPLOYEES_PATH: '/uploads/employees',
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['jpg', 'jpeg', 'png'],
  ALLOWED_MIME_TYPES: ['image/jpg', 'image/jpeg', 'image/png'],
} as const;

// API Constants
export const API_ENDPOINTS = {
  RANDOM_USER: 'https://randomuser.me/api/',
} as const;

// Validation Messages
export const VALIDATION_MESSAGES = {
  COUNTRY_INVALID: 'country must be a valid ISO 3166 country code',
  PAGE_INVALID: 'Page must be a positive number',
  LIMIT_INVALID: 'Limit must be between 1 and 100',
  FILE_TYPE_INVALID: 'Only image files are allowed!',
} as const;

// HTTP Status Messages
export const HTTP_MESSAGES = {
  EMPLOYEE_DELETED: 'Employee deleted successfully',
  APPLICATION_RUNNING: 'Application is running on',
} as const;

// Gender Options
export const GENDER_OPTIONS = ['male', 'female'] as const;
export type EmployeeGender = typeof GENDER_OPTIONS[number];

// Gender type guard and utility functions
export const isValidGender = (value: string): value is EmployeeGender => {
  return GENDER_OPTIONS.includes(value as EmployeeGender);
};

// Title Options
export const TITLE_OPTIONS = ['Mr', 'Mrs', 'Ms', 'Miss'] as const;
export type EmployeeTitle = typeof TITLE_OPTIONS[number];

// Title type guard and utility functions
export const isValidTitle = (value: string): value is EmployeeTitle => {
  return TITLE_OPTIONS.includes(value as EmployeeTitle);
};

