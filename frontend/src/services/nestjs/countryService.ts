import apiClient from '@/lib/apiClient';
import { Country } from '@/types/country';
import { CountryService } from '@/services/types';

export class NestJSCountryService implements CountryService {
  async getCountries(): Promise<Country[]> {
    const response = await apiClient.get('/countries');
    return response.data;
  }
}