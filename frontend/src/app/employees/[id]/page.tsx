'use client';

import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Header } from '@/components/Header';
import { ArrowLeftIcon } from '@/components/icons';
import { useEmployee } from '@/hooks/useEmployee';
import { useCountries } from '@/hooks/useCountries';
import { employeeService } from '@/services';
import { getImageUrl } from '@/utils/imageUrl';
import { getCountryNameByCode } from '@/utils/countryUtils';
import { IMAGE_CONFIG, UI_TEXT } from '../../../constants/app.constants';

export default function EmployeeDetailPage() {
  const [broken, setBroken] = useState(false);
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = params.id as string;
  const { data: employee, isLoading } = useEmployee(id);
  const { data: countries } = useCountries();

  const deleteMutation = useMutation({
    mutationFn: () => employeeService.deleteEmployee(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
      router.push('/employees');
    },
  });
  const isDeleting = deleteMutation.isPending || deleteMutation.isSuccess;

  const handleDelete = async () => {
    if (confirm(UI_TEXT.MESSAGES.DELETE_CONFIRMATION)) {
      try {
        await deleteMutation.mutateAsync();
      } catch {
        alert(UI_TEXT.MESSAGES.DELETE_FAILED);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </main>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <p className="text-red-600">{UI_TEXT.MESSAGES.EMPLOYEE_NOT_FOUND}</p>
            <Link
              href="/employees"
              className="mt-4 inline-block text-blue-600 hover:text-blue-700"
            >
              <ArrowLeftIcon className="w-4 h-4 inline mr-1" />
              Back to Employees
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const displayName = `${employee.title ? employee.title + ' ' : ''}${employee.firstName} ${employee.lastName}`;
  const imageUrl = getImageUrl(employee.picture);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-8">
            <div className="flex items-center space-x-6">
              <div className="relative h-24 w-24 rounded-full overflow-hidden bg-white/10 flex-shrink-0">
                <Image
                  src={imageUrl}
                  alt={displayName}
                  width={96}
                  height={96}
                  className="object-cover"
                  unoptimized={broken}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = IMAGE_CONFIG.DEFAULT_AVATAR;
                    setBroken(true);
                  }}
                />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-white">{displayName}</h1>
                <p className="text-blue-100 text-lg">{employee.email}</p>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Personal Information */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">{UI_TEXT.LABELS.PERSONAL_INFORMATION}</h2>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-500">{UI_TEXT.LABELS.FULL_NAME}</label>
                    <p className="text-gray-900">{displayName}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-500">{UI_TEXT.LABELS.EMAIL}</label>
                    <p className="text-gray-900">{employee.email}</p>
                  </div>

                  {employee.phone && (
                    <div>
                      <label className="block text-sm font-medium text-gray-500">{UI_TEXT.LABELS.PHONE}</label>
                      <p className="text-gray-900">{employee.phone}</p>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-500">{UI_TEXT.LABELS.GENDER}</label>
                    <p className="text-gray-900 capitalize">{employee.gender}</p>
                  </div>

                  {employee.dob && (
                    <div>
                      <label className="block text-sm font-medium text-gray-500">{UI_TEXT.LABELS.DATE_OF_BIRTH}</label>
                      <p className="text-gray-900">
                        {new Date(employee.dob).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Location Information */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">{UI_TEXT.LABELS.LOCATION}</h2>
                <div className="space-y-3">
                  {employee.city && (
                    <div>
                      <label className="block text-sm font-medium text-gray-500">{UI_TEXT.LABELS.CITY}</label>
                      <p className="text-gray-900">{employee.city}</p>
                    </div>
                  )}

                  {employee.country && (
                    <div>
                      <label className="block text-sm font-medium text-gray-500">{UI_TEXT.LABELS.COUNTRY}</label>
                      <p className="text-gray-900">
                        {countries ? getCountryNameByCode(countries, employee.country) : employee.country}
                      </p>
                    </div>
                  )}

                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex space-x-4">
              <Link
                href={`/employees/${employee.id}/edit`}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition-colors"
              >
                {UI_TEXT.BUTTONS.EDIT} Employee
              </Link>

              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white px-6 py-2 rounded-md font-medium transition-colors"
              >
                {isDeleting ? UI_TEXT.MESSAGES.DELETING : UI_TEXT.BUTTONS.DELETE_EMPLOYEE}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}