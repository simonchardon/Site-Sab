import { faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { NavLink } from "react-router";
import { Navigation } from "./Navigation";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-primary fixed z-50">
      <div className="h-30 lg:h-36  flex items-center px-5 justify-between">
        <NavLink to="/">
          <div className="flex items-center ">
            <img
              src="/Logo header.png"
              alt=""
              className="sm:border-r-2 border-text-secondary pr-4 mr-4 w-24 lg:w-28 "
            />
            <h1 className="font-poynterDispNarrow pb-1 hidden sm:block text-6xl text-text-secondary">
              à l’écoute des maux
            </h1>
          </div>
        </NavLink>
        <div className="mr-6 hidden xl:block">
          <Navigation />
        </div>
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="mr-6 pt-1  xl:hidden rounded-full h-12 w-12 flex items-center justify-center transition-all ease-in hover:bg-gray-200/10 active:bg-gray-200/10 cursor-pointer"
        >
          <FontAwesomeIcon
            icon={faBars}
            className="block text-3xl  text-text-secondary"
          />
        </button>
      </div>
      <div
        className={`
    xl:hidden overflow-hidden border-t border-text-secondary/10
    transition-all duration-300 ease-in-out
    ${isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
  `}
      >
        <Navigation onLinkClick={() => setIsMenuOpen(false)} />
      </div>
    </header>
  );
};
