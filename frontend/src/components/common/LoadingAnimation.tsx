import logoBemTransparent from '../../assets/img/logo-bem-transparent.gif';

interface LoadingAnimationProps {
  className?: string;
  progress?: number;
}

const LoadingAnimation = ({ className, progress }: LoadingAnimationProps) => {
  return (
    <div className={`z-50 flex items-center justify-center ${className}`}>
      <div className="relative flex flex-col items-center justify-center">
        <div className="relative flex items-center justify-center">
          <span className="absolute h-32 w-32 rounded-full bg-gold-1/75 animate-ripple"></span>
          <span className="absolute h-32 w-32 rounded-full bg-gold-1/75 animate-ripple ripple-delay"></span>
          <div className="absolute h-30 w-30 rounded-full bg-black-1/70"></div>
          <img
            src={logoBemTransparent}
            className="relative h-24 w-24 p-2"
            alt="Loading Logo"
          />
        </div>
      </div>
      {progress !== undefined && (
        <div className="fixed bottom-16 w-48 text-center">
          <div className="h-2 w-full bg-gray-600 rounded-full overflow-hidden">
            <div
              className="h-full bg-gold-1 rounded-full transition-all duration-300 ease-linear"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-gold-1 mt-2 text-sm font-medium">
            {Math.round(progress)}%
          </p>
        </div>
      )}
    </div>
  );
};

export default LoadingAnimation;