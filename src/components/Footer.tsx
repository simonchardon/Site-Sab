import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export const Footer = () => {
  return (
    <footer className="bg-primary w-full h-30 flex flex-col lg:flex-row items-center justify-around">
      <div className="flex  items-center gap-3">
        <p className="text-secondary text-3xl font-poynterDispNarrow">
          Retrouvez moi sur les réseaux:
        </p>
        <FontAwesomeIcon
          icon={faInstagram as IconDefinition}
          className="text-3xl text-secondary cursor-pointer"
        />
      </div>
      <p className="text-secondary text-xl lg:text-3xl cursor-pointer">
        Mentions légales
      </p>
    </footer>
  );
};
