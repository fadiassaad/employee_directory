import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { EmployeesService } from '../employees/employees.service';
import { CountriesService } from '../countries/countries.service';
import { API_ENDPOINTS, UPLOAD_CONFIG, EmployeeTitle, EmployeeGender } from '../constants/app.constants';
import axios from 'axios';
import * as fs from 'fs';
import * as path from 'path';

interface RandomUserResponse {
  results: Array<{
    gender: EmployeeGender;
    name: {
      title: string;
      first: string;
      last: string;
    };
    location: {
      city: string;
      country: string;
    };
    email: string;
    dob: {
      date: string;
    };
    phone: string;
    picture: {
      large: string;
    };
  }>;
}

async function downloadImage(url: string, filename: string): Promise<string> {
  const uploadsDir = path.join(__dirname, '../..', UPLOAD_CONFIG.EMPLOYEES_DIR.replace('./', ''));

  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  const imagePath = path.join(uploadsDir, filename);

  try {
    const response = await axios({
      method: 'GET',
      url,
      responseType: 'stream',
    });

    const writer = fs.createWriteStream(imagePath);
    response.data.pipe(writer);

    await new Promise<void>((resolve, reject) => {
      writer.on('finish', () => resolve());
      writer.on('error', reject);
    });

    return `/uploads/employees/${filename}`;
  } catch (error) {
    console.error(`Failed to download image from ${url}:`, error);
    return undefined;
  }
}

function getCountryCodeFromName(countryName: string, countries: Array<{ code: string; name: string }>): string {
  // First try exact match
  const exactMatch = countries.find(c => c.name.toLowerCase() === countryName.toLowerCase());
  if (exactMatch) return exactMatch.code;

  // Try partial match for common variations
  const partialMatch = countries.find(c =>
    c.name.toLowerCase().includes(countryName.toLowerCase()) ||
    countryName.toLowerCase().includes(c.name.toLowerCase())
  );
  if (partialMatch) return partialMatch.code;

  // Handle specific known mappings from randomuser.me
  const mappings: Record<string, string> = {
    'United States': 'US',
    'United Kingdom': 'GB',
    'Iran': 'IR',
    'Serbia': 'RS',
    'Turkey': 'TR',
    'Ukraine': 'UA',
    'Switzerland': 'CH',
    'Spain': 'ES',
    'Norway': 'NO',
    'Netherlands': 'NL',
    'New Zealand': 'NZ',
    'Finland': 'FI',
    'France': 'FR',
    'Germany': 'DE',
    'Denmark': 'DK',
    'Canada': 'CA',
    'Brazil': 'BR',
    'Australia': 'AU',
    'Ireland': 'IE',
  };

  const mappedCode = mappings[countryName];
  if (mappedCode) return mappedCode;

  // If no match found, log warning and return the original name
  console.warn(`⚠️  Could not find country code for: "${countryName}". Using original name.`);
  return countryName;
}

async function seedEmployees() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const employeesService = app.get(EmployeesService);
  const countriesService = app.get(CountriesService);

  try {
    // Get countries list for mapping
    const countries = countriesService.getCountries();
    console.log('Fetching employees from randomuser.me...');
    const response = await axios.get<RandomUserResponse>(`${API_ENDPOINTS.RANDOM_USER}?results=300`);

    const employees = response.data.results;
    console.log(`Fetched ${employees.length} employees`);

    for (let i = 0; i < employees.length; i++) {
      const user = employees[i];
      console.log(`Processing employee ${i + 1}/${employees.length}: ${user.name.first} ${user.name.last}`);

      let picturePath: string | undefined;
      if (user.picture?.large) {
        const filename = `${Date.now()}-${i}-${user.name.first.toLowerCase()}.jpg`;
        picturePath = await downloadImage(user.picture.large, filename);
      }

      // Generate realistic timestamps spread over the last 2 years
      const now = new Date();
      const twoYearsAgo = new Date(now.getTime() - (2 * 365 * 24 * 60 * 60 * 1000));
      const randomCreatedAt = new Date(
        twoYearsAgo.getTime() + Math.random() * (now.getTime() - twoYearsAgo.getTime())
      );

      // updatedAt should be between createdAt and now
      const randomUpdatedAt = new Date(
        randomCreatedAt.getTime() + Math.random() * (now.getTime() - randomCreatedAt.getTime())
      );

      const employeeData = {
        gender: user.gender,
        title: user.name.title as EmployeeTitle,
        firstName: user.name.first,
        lastName: user.name.last,
        city: user.location?.city,
        country: user.location?.country ? getCountryCodeFromName(user.location.country, countries) : undefined,
        email: user.email,
        dob: user.dob?.date,
        phone: user.phone,
        createdAt: randomCreatedAt,
        updatedAt: randomUpdatedAt,
      };

      await employeesService.create(employeeData, picturePath);
      console.log(`✓ Created employee: ${user.name.first} ${user.name.last}`);
    }

    console.log(`✅ Successfully seeded ${employees.length} employees`);
  } catch (error) {
    console.error('❌ Error seeding employees:', error);
  } finally {
    await app.close();
  }
}

if (require.main === module) {
  seedEmployees();
}