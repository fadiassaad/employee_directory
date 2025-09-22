import { EmployeeService, CountryService } from './types';
import { NestJSEmployeeService } from './nestjs/employeeService';
import { NestJSCountryService } from './nestjs/countryService';

const employeeService: EmployeeService = new NestJSEmployeeService();
const countryService: CountryService = new NestJSCountryService();

export { employeeService, countryService };