import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NavLink } from "react-router";

export const Footer = () => {
  return (
    <footer className="bg-primary w-full h-30 flex flex-col lg:flex-row items-center justify-around relative lg:pr-48">
      <div className="flex  items-center gap-3 z50">
        <p className="text-secondary text-3xl font-poynterDispNarrow">
          Retrouvez moi sur les réseaux:
        </p>
        <a
          href="https://www.instagram.com/a_lecoute_des_maux_3/"
          target="_blank"
          rel="noopener"
        >
          <FontAwesomeIcon
            icon={faInstagram as IconDefinition}
            className="text-3xl text-secondary cursor-pointer"
          />
        </a>
      </div>
      <NavLink to={"/mention-legal"}>
        <p className="text-secondary text-xl lg:text-3xl font-poynterDispNarrow cursor-pointer">
          Mentions légales
        </p>
      </NavLink>
    </footer>
  );
};
