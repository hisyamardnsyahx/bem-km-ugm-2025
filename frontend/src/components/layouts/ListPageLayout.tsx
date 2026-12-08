import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PlusIcon } from '../icons/Icons';

interface ListPageLayoutProps {
  title: string;
  subtitle: string;
  addLink: string;
  addText: string;
  children: ReactNode;
}

const ListPageLayout = ({ title, subtitle, addLink, addText, children }: ListPageLayoutProps) => {
  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
          <p className="mt-2 text-sm text-gray-700">{subtitle}</p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <Link
            to={addLink}
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-black-1 px-4 py-2 text-sm font-medium text-gold-1 shadow-sm hover:bg-black-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-2 sm:w-auto"
          >
            <PlusIcon />
            {addText}
          </Link>
        </div>
      </div>
      <div className="mt-8">{children}</div>
    </div>
  );
};

export default ListPageLayout; 