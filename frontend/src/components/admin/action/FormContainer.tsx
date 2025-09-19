import React from 'react';

interface FormContainerProps {
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  isSubmitting: boolean;
  submitButtonText: string;
  children: React.ReactNode;
}

const FormContainer: React.FC<FormContainerProps> = ({
  onSubmit,
  onCancel,
  isSubmitting,
  submitButtonText,
  children,
}) => {
  return (
    <form onSubmit={onSubmit} className="relative space-y-6 p-6">
      {children}
      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-2"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-black-1 hover:bg-black-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-2"
        >
          {isSubmitting ? 'Menyimpan...' : submitButtonText}
        </button>
      </div>
    </form>
  );
};

export default FormContainer; 