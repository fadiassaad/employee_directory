'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Header } from '@/components/Header';
import { EmployeeForm } from '@/components/EmployeeForm';
import { useEmployee } from '@/hooks/useEmployee';
import { employeeService } from '@/services';
import { EmployeeFormData } from '@/types/forms';
import { UI_TEXT } from '@/constants/app.constants';

export default function EditEmployeePage() {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = params.id as string;

  const { data: employee, isLoading, error } = useEmployee(id);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateMutation = useMutation({
    mutationFn: ({ data, picture }: { data: EmployeeFormData; picture?: File }) =>
      employeeService.updateEmployee(id, data, picture),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employee', id] });
      queryClient.invalidateQueries({ queryKey: ['employees'] });
      router.push(`/employees/${id}`);
    },
  });

  const handleSubmit = async (data: EmployeeFormData, picture?: File) => {
    setIsSubmitting(true);
    try {
      await updateMutation.mutateAsync({ data, picture });
    } catch (error) {
      setIsSubmitting(false);
      throw error;
    }
  };

  const handleCancel = () => {
    router.push(`/employees/${id}`);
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

  if (error || !employee) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <p className="text-red-600">{UI_TEXT.MESSAGES.NO_EMPLOYEES_FOUND}</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900">
              Edit Employee: {employee.firstName} {employee.lastName}
            </h1>
            <p className="text-gray-600 mt-1">Update the employee information below.</p>
          </div>
          <div className="p-6">
            <EmployeeForm
              initialData={employee}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              isSubmitting={isSubmitting}
              submitLabel={UI_TEXT.BUTTONS.UPDATE_EMPLOYEE}
            />
          </div>
        </div>
      </main>
    </div>
  );
}