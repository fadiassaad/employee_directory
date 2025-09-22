import { IsEmail, IsIn, IsNotEmpty, IsOptional, IsString, IsDateString } from 'class-validator';
import { IsValidCountryCode } from '../validators/is-valid-country-code.validator';
import { TITLE_OPTIONS, EmployeeTitle, GENDER_OPTIONS, EmployeeGender } from '../constants/app.constants';

export class CreateEmployeeDto {
  @IsNotEmpty()
  @IsIn(GENDER_OPTIONS)
  gender: EmployeeGender;

  @IsOptional()
  @IsIn(TITLE_OPTIONS)
  title?: EmployeeTitle;

  @IsNotEmpty()
  @IsString()
  firstName: string;

  @IsNotEmpty()
  @IsString()
  lastName: string;

  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsString()
  @IsValidCountryCode()
  country?: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsOptional()
  @IsDateString()
  dob?: string;

  @IsOptional()
  @IsString()
  phone?: string;

}