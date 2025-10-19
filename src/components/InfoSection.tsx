import type React from "react";

interface InfoSectionProps {
  title: string;
  description: string;
}

export const InfoSection: React.FC<InfoSectionProps> = ({
  title,
  description,
}) => {
  return (
    <div className="lg:max-w-[70%]">
      <p className="text-secondary font-poynterDispNarrow text-2xl">{title}</p>
      <p className="text-secondary font-poynterDisp text-lg">{description}</p>
    </div>
  );
};
