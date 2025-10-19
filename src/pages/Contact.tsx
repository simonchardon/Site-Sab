import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export const Contact = () => {
  return (
    <div className="flex flex-grow relative">
      <img
        src="/flower-brown.svg"
        alt=""
        className="absolute top-4 left-1/3 rotate-90 h-48 z-30 hidden lg:block"
      />
      <div className="flex flex-grow bg-[url(/Logo secondary.png)]">
        <div className="flex-grow flex justify-center my-8 mx-3">
          <div className="flex flex-col items-center justify-center max-w-[470px]">
            <div>
              <h4 className="text-4xl font-poynterDispNarrow font-semibold text-brownprimary">
                Sabrina Monnot
              </h4>
              <p className="mt-2 text-brownprimary/80 text-2xl">
                Naturopathe et réflexologue
              </p>
              <div className="w-full mt-5 pb-10 flex flex-col gap-3 border-b-3 border-brownprimary">
                <p className="text-brownprimary/80 text-xl">
                  <span className="font-poynterDispNarrow text-3xl">
                    Adresse :
                  </span>{" "}
                  4, rue de la Gare – 25800 Valdahon
                </p>
                <p className="text-brownprimary/80 text-xl">
                  <span className="font-poynterDispNarrow text-3xl">
                    Téléphone :
                  </span>{" "}
                  06 99 69 81 83
                </p>
                <a
                  href="mailto:alecoutedesmaux@outlook.com"
                  className="text-brownprimary/80 text-xl"
                >
                  <span className="font-poynterDispNarrow text-3xl">
                    Mail :
                  </span>{" "}
                  alecoutedesmaux@outlook.com
                </a>
              </div>
              <h4 className="mt-5 text-3xl font-semibold text-brownprimary/80 italic">
                Horaires du cabinet
              </h4>
              <div className="w-full mt-2 pb-10 flex flex-col border-b-3 border-brownprimary">
                <p className="text-brownprimary/80 text-xl">
                  <span className="font-poynterDispNarrow text-2xl">
                    Lundi :
                  </span>{" "}
                  09h00 – 19h00
                </p>
                <p className="text-brownprimary/80 text-xl">
                  <span className="font-poynterDispNarrow text-2xl">
                    Mardi :
                  </span>{" "}
                  09h00 – 19h00
                </p>
                <p className="text-brownprimary/80 text-xl">
                  <span className="font-poynterDispNarrow text-2xl">
                    Mercredi :
                  </span>{" "}
                  Fermé
                </p>
                <p className="text-brownprimary/80 text-xl">
                  <span className="font-poynterDispNarrow text-2xl">
                    Jeudi :
                  </span>{" "}
                  09h00 – 19h00
                </p>
                <p className="text-brownprimary/80 text-xl">
                  <span className="font-poynterDispNarrow text-2xl">
                    Vendredi :
                  </span>{" "}
                  09h00 – 19h00
                </p>
                <p className="text-brownprimary/80 text-xl">
                  <span className="font-poynterDispNarrow text-2xl">
                    Samedi :
                  </span>{" "}
                  09h00 – 13h00
                </p>
                <p className="text-brownprimary/80 text-xl">
                  <span className="font-poynterDispNarrow text-2xl">
                    Dimanche :
                  </span>{" "}
                  Fermé
                </p>
              </div>
              <div className="flex items-center gap-3 mt-5">
                <a
                  href="https://www.instagram.com/a_lecoute_des_maux_3/"
                  target="_blank"
                  rel="noopener"
                  className="bg-brownprimary/80 h-10 w-10 rounded-full flex items-center justify-center"
                >
                  <FontAwesomeIcon
                    icon={faInstagram as IconDefinition}
                    className="text-xl text-secondary"
                  />
                </a>

                <p className="text-3xl font-poynterDispNarrow text-brownprimary/80">
                  a_lecoute_des_maux_3
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-grow max-w-[55%] h-full hidden lg:block w-4/6 bg-[url(/table.jpeg)] bg-cover bg-center image-triangle relative">
          <img
            src="/flower-brown.svg"
            alt=""
            className="absolute top-4 -right-12 rotate-180 h-48"
          />
        </div>
      </div>
    </div>
  );
};
