import React from 'react';

const NoDataIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg"
    className="w-16 h-16"  
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"/>
    <path d="M14 2v4a2 2 0 0 0 2 2h4"/>
    <path d="m8 12.5-5 5"/>
    <path d="m3 12.5 5 5"/>
  </svg>
);

const NoResultsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" 
    className="w-16 h-16" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
  >
    <path d="m13.5 8.5-5 5"/>
    <path d="m8.5 8.5 5 5"/>
    <circle cx="11" cy="11" r="8"/>
    <path d="m21 21-4.3-4.3"/>
  </svg>
);

interface EmptyStateProps {
  name: string;
  type: 'no-data' | 'no-results';
  searchTerm?: string;
}

interface EmptyStateConfig {
  icon: React.ReactNode;
  title: string;
  message: (name: string, searchTerm?: string) => string;
  iconColor: string;
  accent: string;
}

const emptyStateConfig: Record<EmptyStateProps['type'], EmptyStateConfig> = {
  'no-data': {
    icon: <NoDataIcon />,
    title: 'Belum Ada Data',
    message: (name) => `Saat ini belum ada data ${name} yang tersedia untuk ditampilkan.`,
    iconColor: '#5A5A5A',
    accent: '#D0AF6F',
  },
  'no-results': {
    icon: <NoResultsIcon />,
    title: 'Pencarian Tidak Ditemukan',
    message: (_, searchTerm) => `Tidak ada hasil yang cocok dengan pencarian "${searchTerm}".`,
    iconColor: '#5A5A5A',
    accent: '#D0AF6F',
  },
  
};

// --- Komponen Utama ---

const EmptyState: React.FC<EmptyStateProps> = ({ name, type, searchTerm }) => {
  const config = emptyStateConfig[type];

  return (
    <div className="flex h-[70vh] items-center justify-center bg-black-1/70 rounded-2xl border-4 border-gold-1 p-4">
      <div className="flex w-full max-w-md flex-col items-center space-y-6 text-center">
        <div
          className="relative flex items-center justify-center rounded-full p-6"
          style={{
            background: 'rgba(90, 90, 90, 0.25)',
            border: `2px solid ${config.accent}`,
            boxShadow: `0 0 25px -5px ${config.accent}30`,
          }}
        >
          <div style={{ color: config.iconColor }}>{config.icon}</div>
          <div
            className="absolute inset-0 animate-pulse rounded-full"
            style={{
              border: `1px solid ${config.accent}`,
              opacity: 0.3,
            }}
          />
        </div>

        <div className="space-y-3">
          <h3
            className="text-xl font-semibold"
            style={{
              color: config.accent,
              fontFamily: "'Cromlin-Regular', sans-serif",
            }}
          >
            {config.title}
          </h3>
          <p
            className="text-base leading-relaxed text-gray-300"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            {config.message(name, searchTerm)}
          </p>
        </div>

        {type === 'no-results' && (
          <div className="mt-2 w-full border-t border-white/10 pt-4">
            <p className="text-sm text-white/60">
              Coba gunakan kata kunci yang berbeda atau periksa kembali ejaan Anda.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmptyState;