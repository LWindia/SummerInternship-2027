import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Linkedin } from 'lucide-react';
import { avatarThumb } from '@/lib/cloudinary';


interface StudentProfileCardProps {
  linkedinUrl: string;
  studentName: string;
  role: string;
  companyLogoUrl?: string;
  profileImage: string;
}

const StudentMobileCard: React.FC<StudentProfileCardProps> = ({
  linkedinUrl,
  studentName,
  role,
  companyLogoUrl,
  profileImage,
}) => {
  return (
    <Card className="bg-lw-white border-lw-line shadow-none hover:border-lw-red/50 transition-colors p-2 sm:p-3 md:p-4 flex gap-2 sm:gap-3 md:gap-4 w-full h-auto sm:h-24 relative">
      {/* Left side - Student Image */}
      <div className="flex-shrink-0">
        <div className="w-12 h-12 sm:w-8 sm:h-8 md:w-16 md:h-16 rounded-full overflow-hidden bg-lw-mist">
          <img
            src={avatarThumb(profileImage)} // small face-cropped thumbnail of the profile photo
            alt={`Profile of ${studentName}`} // Dynamic alt text - more accessible
            width={64}
            height={64}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Right side content */}
      <div className="flex-grow flex flex-col justify-between">
        {/* Top row with name */}
        <div className="flex justify-between items-start">
          <h3 className="text-xs sm:text-sm font-bold text-lw-ink truncate max-w-[150px] sm:max-w-[200px]">
            {studentName} {/* Dynamic Student Name from props */}
          </h3>
        </div>

        {/* Company section */}
        <div className="flex flex-row">
            <div className='min-w-[10px]'>
          <p className="text-[8px] w-full sm:text-[9px] p-[2px] text-lw-body font-semibold line-clamp-2">
            {role.length < 17 ? role + '.'.repeat(16 - role.length) :  role.slice(0, 17)}
          </p>
          </div>
        </div>
      </div>

      {/* Badge - now a clickable link to LinkedIn Profile */}
      <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="absolute top-0.5 right-0.5">
        <Badge
          variant="outline"
          className="flex items-center gap-1 text-lw-subtle hover:bg-lw-mist hover:text-lw-ink cursor-pointer text-[8px] sm:text-xs"
        >
          <Linkedin className="w-2 h-2" />
        </Badge>
      </a>
    </Card>
  );
};

export default StudentMobileCard;