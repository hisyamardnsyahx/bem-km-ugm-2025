import MainLayout from "../layouts/MainLayout";

export const ArticleDetailSkeleton = () => {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col items-center space-y-12">
        {/* Title and Meta Skeleton */}
        <div className="flex flex-col items-center space-y-4 w-full">
          {/* Title Skeleton */}
          <div className="w-full max-w-3xl space-y-3">
            <div 
              className="h-16 rounded-lg mx-auto animate-pulse"
              style={{
                background: 'linear-gradient(90deg, rgba(90, 90, 90, 0.3) 0%, rgba(90, 90, 90, 0.5) 50%, rgba(90, 90, 90, 0.3) 100%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 1.5s infinite'
              }}
            />
          </div>
          
          {/* Meta Info Skeleton */}
          <div 
            className="h-6 w-64 rounded-lg animate-pulse"
            style={{
              background: 'linear-gradient(90deg, rgba(90, 90, 90, 0.3) 0%, rgba(90, 90, 90, 0.5) 50%, rgba(90, 90, 90, 0.3) 100%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s infinite',
              animationDelay: '0.2s'
            }}
          />
        </div>

        {/* Image Skeleton */}
        <div className="w-full h-96 rounded-lg overflow-hidden relative">
          <div 
            className="w-full h-full animate-pulse"
            style={{
              background: 'linear-gradient(90deg, rgba(90, 90, 90, 0.3) 0%, rgba(90, 90, 90, 0.5) 50%, rgba(90, 90, 90, 0.3) 100%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s infinite',
              animationDelay: '0.3s'
            }}
          />
          {/* Image placeholder icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 opacity-30" style={{ color: '#5A5A5A' }}>
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Content Skeleton */}
        <div className="w-full space-y-4">
          {/* Paragraph skeletons */}
          {[...Array(4)].map((_, index) => (
            <div key={index} className="space-y-2">
              <div 
                className="h-4 w-full rounded animate-pulse"
                style={{
                  background: 'linear-gradient(90deg, rgba(90, 90, 90, 0.3) 0%, rgba(90, 90, 90, 0.5) 50%, rgba(90, 90, 90, 0.3) 100%)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 1.5s infinite',
                  animationDelay: `${0.4 + index * 0.1}s`
                }}
              />
              <div 
                className="h-4 w-11/12 rounded animate-pulse"
                style={{
                  background: 'linear-gradient(90deg, rgba(90, 90, 90, 0.3) 0%, rgba(90, 90, 90, 0.5) 50%, rgba(90, 90, 90, 0.3) 100%)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 1.5s infinite',
                  animationDelay: `${0.45 + index * 0.1}s`
                }}
              />
              <div 
                className="h-4 w-4/5 rounded animate-pulse"
                style={{
                  background: 'linear-gradient(90deg, rgba(90, 90, 90, 0.3) 0%, rgba(90, 90, 90, 0.5) 50%, rgba(90, 90, 90, 0.3) 100%)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 1.5s infinite',
                  animationDelay: `${0.5 + index * 0.1}s`
                }}
              />
            </div>
          ))}
        </div>

        {/* Related Articles Skeleton */}
        <div className="w-full mt-2">
          <div className="flex justify-between items-center mt-8">
            <div 
              className="h-8 w-48 rounded animate-pulse"
              style={{
                background: 'linear-gradient(90deg, rgba(216, 185, 147, 0.3) 0%, rgba(216, 185, 147, 0.5) 50%, rgba(216, 185, 147, 0.3) 100%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 1.5s infinite',
                animationDelay: '0.8s'
              }}
            />
            <div 
              className="h-10 w-24 rounded-full animate-pulse"
              style={{
                background: 'linear-gradient(90deg, rgba(188, 154, 86, 0.3) 0%, rgba(188, 154, 86, 0.5) 50%, rgba(188, 154, 86, 0.3) 100%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 1.5s infinite',
                animationDelay: '0.9s'
              }}
            />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-8">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="space-y-4">
                {/* Article Card Skeleton */}
                <div 
                  className="h-48 w-full rounded-lg animate-pulse"
                  style={{
                    background: 'linear-gradient(90deg, rgba(90, 90, 90, 0.3) 0%, rgba(90, 90, 90, 0.5) 50%, rgba(90, 90, 90, 0.3) 100%)',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 1.5s infinite',
                    animationDelay: `${1.0 + index * 0.1}s`
                  }}
                />
                <div className="space-y-2">
                  <div 
                    className="h-4 w-full rounded animate-pulse"
                    style={{
                      background: 'linear-gradient(90deg, rgba(90, 90, 90, 0.3) 0%, rgba(90, 90, 90, 0.5) 50%, rgba(90, 90, 90, 0.3) 100%)',
                      backgroundSize: '200% 100%',
                      animation: 'shimmer 1.5s infinite',
                      animationDelay: `${1.1 + index * 0.1}s`
                    }}
                  />
                  <div 
                    className="h-4 w-3/4 rounded animate-pulse"
                    style={{
                      background: 'linear-gradient(90deg, rgba(90, 90, 90, 0.3) 0%, rgba(90, 90, 90, 0.5) 50%, rgba(90, 90, 90, 0.3) 100%)',
                      backgroundSize: '200% 100%',
                      animation: 'shimmer 1.5s infinite',
                      animationDelay: `${1.2 + index * 0.1}s`
                    }}
                  />
                  <div 
                    className="h-3 w-1/2 rounded animate-pulse"
                    style={{
                      background: 'linear-gradient(90deg, rgba(90, 90, 90, 0.3) 0%, rgba(90, 90, 90, 0.5) 50%, rgba(90, 90, 90, 0.3) 100%)',
                      backgroundSize: '200% 100%',
                      animation: 'shimmer 1.5s infinite',
                      animationDelay: `${1.3 + index * 0.1}s`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};