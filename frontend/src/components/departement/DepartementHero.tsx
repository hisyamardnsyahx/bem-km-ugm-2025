interface DepartmentHeroProps {
  title: string;
  description: string;
  heroImage: string;
}

const DepartmentHero: React.FC<DepartmentHeroProps> = ({ title, description, heroImage }) => {
  return (
    <div
      className="w-full bg-cover bg-center bg-no-repeat relative"
      style={{
        height: '1302px',
        aspectRatio: '36/31',
        background: `linear-gradient(180deg, #1B1B1B 0%, rgba(129, 129, 129, 0.00) 22.05%, rgba(27, 27, 27, 0.76) 58.02%, #1B1B1B 65.21%), url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="relative w-full h-full">
        <div className="absolute flex-row justify-center items-center top-[70%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center z-10">
          <h1 className="text-5xl sm:text-6xl mb-4 mx-4 md:text-7xl font-cromlin-regular text-[#D8B993] leading-tight">
            {title}
          </h1>
          <div className="flex justify-center mx-4 sm:mx-8">
            <p className="text-white max-w-4xl text-md sm:text-lg md:text-xl font-[400] font-poppins text-center" style={{ lineHeight: '1.75rem' }}>
            {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepartmentHero;