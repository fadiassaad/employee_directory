import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Employee } from '@/types/employee';
import { Country } from '@/types/country';
import { getImageUrl } from '@/utils/imageUrl';
import { getCountryNameByCode } from '@/utils/countryUtils';
import { IMAGE_CONFIG } from '../constants/app.constants';
import { LocationIcon } from '@/components/icons';

interface EmployeeCardProps {
  employee: Employee;
  countries?: Country[];
}

export function EmployeeCard({ employee, countries }: EmployeeCardProps) {
  const [broken, setBroken] = useState(false);
  const displayName = `${employee.title ? employee.title + ' ' : ''}${employee.firstName} ${employee.lastName}`;
  const imageUrl = getImageUrl(employee.picture);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex items-center space-x-4">
          <div className="relative h-16 w-16 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
            <Image
              src={imageUrl}
              alt={displayName}
              width={64}
              height={64}
              className="object-cover"
              unoptimized={broken}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = IMAGE_CONFIG.DEFAULT_AVATAR;
                setBroken(true);
              }}
            />
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 truncate">
              {displayName}
            </h3>
            <p className="text-sm text-gray-600 truncate">{employee.email}</p>
            {employee.phone && (
              <p className="text-sm text-gray-500 truncate">{employee.phone}</p>
            )}
          </div>
        </div>

        <div className="mt-4">
          {employee.city && employee.country && (
            <p className="text-sm text-gray-600 flex items-center">
              <LocationIcon className="w-4 h-4 mr-1 text-gray-500" />
              {employee.city}, {countries ? getCountryNameByCode(countries, employee.country) : employee.country}
            </p>
          )}
          {employee.gender && (
            <span className="inline-block mt-2 px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">
              {employee.gender}
            </span>
          )}
        </div>

        <div className="mt-4 flex space-x-2">
          <Link
            href={`/employees/${employee.id}`}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium text-center transition-colors"
          >
            View Details
          </Link>
          <Link
            href={`/employees/${employee.id}/edit`}
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-medium text-center transition-colors"
          >
            Edit
          </Link>
        </div>
      </div>
    </div>
  );
}