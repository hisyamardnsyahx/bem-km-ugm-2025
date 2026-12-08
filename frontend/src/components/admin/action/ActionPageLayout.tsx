import React from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import LoadingAnimation from '../../common/LoadingAnimation';

interface ActionPageLayoutProps {
  pageTitle: string;
  pageDescription: string;
  isLoading: boolean;
  loadingMessage?: string;
  successMessage?: string | null;
  errorMessage?: string | null;
  children: React.ReactNode;
}

const ActionPageLayout: React.FC<ActionPageLayoutProps> = ({
  pageTitle,
  pageDescription,
  isLoading,
  successMessage,
  errorMessage,
  children,
}) => {
  return (
    <DashboardLayout>
      {isLoading ? (
        <div className="mt-6 text-center flex justify-center items-center h-[60vh]">
          <LoadingAnimation />
        </div>
      ) : (
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="sm:flex sm:items-center">
          <div className="sm:flex-auto">
            <h1 className="text-2xl font-cromlin-bold text-gray-900">{pageTitle}</h1>
            <p className="mt-2 text-sm text-gray-700">{pageDescription}</p>
          </div>
        </div>
        
        {successMessage && (
          <div className="mt-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
            <span className="block sm:inline">{successMessage}</span>
          </div>
        )}
        
        {errorMessage && (
          <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
            <span className="block sm:inline">{errorMessage}</span>
          </div>
        )}
        
        <div className="mt-8 bg-white shadow-md rounded-lg border border-gray-200 overflow-hidden">
          {children}
        </div>
      </div>
      )}
    </DashboardLayout>
  );
};

export default ActionPageLayout; 