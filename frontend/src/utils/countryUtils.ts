import { Country } from '@/types/country';

export function getCountryNameByCode(countries: Country[], code: string): string {
  const country = countries.find(c => c.code === code);
  return country?.name || code;
}