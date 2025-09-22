
// Image Configuration
export const IMAGE_CONFIG = {
  DEFAULT_AVATAR: '/default-avatar.png',
} as const;

// UI Text Constants
export const UI_TEXT = {
  APP_TITLE: 'Employee Directory',
  APP_DESCRIPTION: 'Full Stack Employee Directory Application',
  BUTTONS: {
    ADD_NEW_EMPLOYEE: 'Add New Employee',
    SAVE_EMPLOYEE: 'Save Employee',
    CREATE_EMPLOYEE: 'Create Employee',
    UPDATE_EMPLOYEE: 'Update Employee',
    DELETE_EMPLOYEE: 'Delete Employee',
    VIEW_DETAILS: 'View Details',
    EDIT: 'Edit',
    CANCEL: 'Cancel',
    HOME: 'Home',
    FILTERS: 'Filters',
    PREVIOUS: 'Previous',
    NEXT: 'Next',
  },
  MESSAGES: {
    NO_EMPLOYEES_FOUND: 'No employees were found.',
    ADJUST_SEARCH_FILTERS: 'Try adjusting your search or filters.',
    EMPLOYEE_NOT_FOUND: 'Employee not found.',
    ERROR_LOADING: 'Error loading employees. Please try again.',
    DELETE_CONFIRMATION: 'Are you sure you want to delete this employee?',
    DELETE_FAILED: 'Failed to delete employee. Please try again.',
    LOADING: 'Loading...',
    DELETING: 'Deleting...',
  },
  PLACEHOLDERS: {
    SEARCH_EMPLOYEES: 'Search employees by name, email, or phone...',
    SELECT_TITLE: 'Select title',
    SELECT_COUNTRY: 'Select a country',
    COUNTRY_EXAMPLE: 'e.g. United States',
    CITY_EXAMPLE: 'e.g. New York',
    NATIONALITY_EXAMPLE: 'e.g. US',
  },
  LABELS: {
    ALL: 'All',
    ALL_COUNTRIES: 'All Countries',
    GENDER: 'Gender',
    TITLE: 'Title',
    FIRST_NAME: 'First Name',
    LAST_NAME: 'Last Name',
    EMAIL: 'Email',
    PHONE: 'Phone',
    DATE_OF_BIRTH: 'Date of Birth',
    CITY: 'City',
    COUNTRY: 'Country',
    NATIONALITY: 'Nationality',
    PICTURE: 'Picture',
    PERSONAL_INFORMATION: 'Personal Information',
    LOCATION: 'Location',
    FULL_NAME: 'Full Name',
  },
} as const;

// Gender Options
export const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
] as const;

export type EmployeeGender = typeof GENDER_OPTIONS[number]['value'];

// Title Options
export const TITLE_OPTIONS = [
  { value: 'Mr', label: 'Mr' },
  { value: 'Mrs', label: 'Mrs' },
  { value: 'Ms', label: 'Ms' },
  { value: 'Miss', label: 'Miss' },
] as const;

export type EmployeeTitle = typeof TITLE_OPTIONS[number]['value'];

