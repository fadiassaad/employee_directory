'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Header } from '@/components/Header';
import { EmployeeForm } from '@/components/EmployeeForm';
import { employeeService } from '@/services';
import { EmployeeFormData } from '@/types/forms';
import { UI_TEXT } from '@/constants/app.constants';

export default function NewEmployeePage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createMutation = useMutation({
    mutationFn: ({ data, picture }: { data: EmployeeFormData; picture?: File }) =>
      employeeService.createEmployee(data, picture),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] });
      router.push('/employees');
    },
  });

  const handleSubmit = async (data: EmployeeFormData, picture?: File) => {
    setIsSubmitting(true);
    try {
      await createMutation.mutateAsync({ data, picture });
    } catch (error) {
      setIsSubmitting(false);
      throw error;
    }
  };

  const handleCancel = () => {
    router.push('/employees');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900">{UI_TEXT.BUTTONS.ADD_NEW_EMPLOYEE}</h1>
            <p className="text-gray-600 mt-1">Fill in the information below to create a new employee record.</p>
          </div>

          <div className="p-6">
            <EmployeeForm
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              isSubmitting={isSubmitting}
              submitLabel={UI_TEXT.BUTTONS.CREATE_EMPLOYEE}
            />
          </div>
        </div>
      </main>
    </div>
  );
}