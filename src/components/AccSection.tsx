import { faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type React from "react";
import { useState, type ReactNode } from "react";

interface AccSectionProps {
  title: string;
  children: ReactNode;
  description: string;
}

export const AccSection: React.FC<AccSectionProps> = ({
  title,
  children,
  description,
}) => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <div className="bg-secondary w-[95%] lg:w-[80%] rounded-[50px] border-2 border-primary overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className=" flex items-center justify-between h-24 border-b-2 bg-primary lg:bg-secondary border-primary rounded-full w-full  cursor-pointer"
      >
        <div className="h-full flex items-center gap-6">
          <div className="h-full bg-primary flex justify-center items-center rounded-full text-3xl p-10 lg:px-20 text-secondary lg:min-w-md">
            {title}
          </div>
          <div className="text-2xl text-primary italic font-bold hidden lg:block">
            {description}
          </div>
        </div>
        <div className="h-24 w-24 bg-primary flex items-center justify-center rounded-full">
          <FontAwesomeIcon
            icon={open ? faChevronUp : faChevronDown}
            className="text-4xl text-secondary"
          />
        </div>
      </button>

      {open ? children : null}
    </div>
  );
};
