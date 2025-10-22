import { NavLink } from "react-router";

export const Navigation = ({ onLinkClick }: { onLinkClick?: () => void }) => {
  return (
    <nav>
      <ul className="flex flex-col xl:flex-row gap-2 xl:gap-4 p-5 xl:p-0 text-text-secondary font-poynterDisp tracking-tight font-bold text-xl  2xl:text-3xl ">
        <NavLink onClick={onLinkClick} to="/">
          Accueil
        </NavLink>
        <div className="border-r-2 border-text-secondary" />
        <NavLink onClick={onLinkClick} to="/qui-suis-je">
          Qui suis-je ?
        </NavLink>
        <div className="border-r-2  border-text-secondary" />
        <NavLink onClick={onLinkClick} to="/mes-accompagnements">
          Mes accompagnements
        </NavLink>
        <div className="border-r-2 border-text-secondary" />
        <NavLink onClick={onLinkClick} to="/tarifs">
          Tarifs
        </NavLink>
        <div className="border-r-2 border-text-secondary" />
        <NavLink onClick={onLinkClick} to="/contact">
          Contact
        </NavLink>
      </ul>
    </nav>
  );
};
