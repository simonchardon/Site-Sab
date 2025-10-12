import type React from "react";
import { NavLink } from "react-router";

interface ButtonProps {
  to: string;
  label: string;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  to,
  className = "",
}) => {
  return (
    <NavLink to={to}>
      <div
        className={`px-6 py-2  bg-secondary font-poynterDispNarrow font-bold text-3xl text-primary border border-primary  rounded-full whitespace-nowrap flex items-center justify-center ${className}`}
      >
        {label}
      </div>
    </NavLink>
  );
};
