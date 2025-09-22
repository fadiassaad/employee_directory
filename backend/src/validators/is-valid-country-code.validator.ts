import { registerDecorator, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator';
import { Injectable } from '@nestjs/common';
import { CountriesService } from '../countries/countries.service';

@ValidatorConstraint({ name: 'isValidCountryCode', async: false })
@Injectable()
export class IsValidCountryCodeConstraint implements ValidatorConstraintInterface {
  constructor(private countriesService: CountriesService) {}

  validate(countryCode: string): boolean {
    if (!countryCode) return true;

    const countries = this.countriesService.getCountries();
    return countries.some(country => country.code === countryCode);
  }

  defaultMessage(): string {
    return 'country must be a valid ISO 3166 country code';
  }
}

export function IsValidCountryCode(validationOptions?: ValidationOptions) {
  return function (object: any, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsValidCountryCodeConstraint,
    });
  };
}