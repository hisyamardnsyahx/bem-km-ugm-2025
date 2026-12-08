import { useState } from 'react';
import ProgramKerjaCard from '../profile/ProgramKerjaCard';
import ShowMoreButton from '../article/ShowMoreButton';

interface WorkProgram {
  title: string;
  imageUrl: string;
  description: string;
  date: string;
}

interface WorkProgramSectionProps {
  programs: WorkProgram[];
}

const WorkProgramSection: React.FC<WorkProgramSectionProps> = ({ programs }) => {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="bg-gradient-to-b to-3% from-black-1 to-[#1E1E1E] pt-8 pb-16 px-4 sm:px-6 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl ms:text-5xl font-poppins font-bold text-[#E6CCAF] mb-8">Program Kerja</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {programs.slice(0, showMore ? programs.length : 4).map((program, index) => (
            <ProgramKerjaCard
              key={index}
              title={program.title}
              imageUrl={program.imageUrl}
              description={program.description}
              date={program.date}
            />
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <ShowMoreButton
            showMore={showMore}
            onClick={() => setShowMore(!showMore)}
            totalCount={programs.length}
          />
        </div>
      </div>
    </div>
  );
};

export default WorkProgramSection;