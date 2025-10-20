import { Button } from "../components/Button";

export const Who = () => {
  return (
    <div className="w-full">
      <div className="flex relative ">
        <img
          src="/flower-brown.svg"
          alt=""
          className="absolute bottom-0 left-2/5 z-20 h-48 -rotate-90  hidden lg:block"
        />
        <div className=" flex flex-grow  bg-[url(/Logo secondary.png)]">
          <div className="flex-grow  flex justify-center my-8 lg:my-0 mx-3  ">
            <div className="flex flex-col items-center justify-center max-w-[470px]">
              <div>
                <h4 className="text-5xl font-poynterDispNarrow font-semibold text-brownprimary">
                  Sabrina Monnot
                </h4>
                <p className="mt-5 text-brownprimary/80 text-xl">
                  Naturopathe certifiée et praticienne en réflexologie
                  plantaire, formée au centre NATUROFORM à Mathay.
                </p>
                <p className="mt-5 text-brownprimary/80 text-xl ">
                  Passionnée par le vivant et profondément connectée à la
                  nature, je trouve dans chaque balade un apaisement, une source
                  d’énergie et un émerveillement renouvelé.
                </p>
                <p className="mt-5 text-brownprimary/80 text-xl">
                  Après plusieurs années passées dans le secteur industriel,
                  j’ai ressenti le besoin de donner un nouveau sens à ma vie
                  professionnelle. J’ai choisi de créer un espace où l’écoute,
                  la bienveillance et la présence à l’instant sont essentielles.
                </p>
                <p className="mt-5 text-brownprimary/80 text-xl">
                  Un lieu d’échange et d’accompagnement, où je peux transmettre
                  avec sincérité des outils simples et naturels pour préserver
                  ou retrouver l’équilibre et le bien-être.
                </p>
              </div>
            </div>
          </div>
          <div className="flex-grow max-w-[55%] h-[800px] hidden lg:block w-4/6 bg-[url(/table.jpeg)] bg-cover bg-center image-triangle relative">
            <img
              src="/flower-brown.svg"
              alt=""
              className="absolute top-4 -right-12 rotate-180 h-48"
            />
            <div className="absolute bottom-[20%] right-[15%]">
              <Button
                label="Prenez rendez-vous !"
                to="/contact"
                className="text-5xl"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="min-h-40 bg-brownprimary text-secondary flex flex-col items-center  justify-center">
        <div className="max-w-[80%] my-5">
          <p className="text-3xl font-poynterDisp font-semibold">
            « Le bonheur ne se trouve pas au sommet de la montagne, mais dans la
            façon de la gravir »
          </p>
          <p className="text-end text-xl">Confucius</p>
        </div>
      </div>
      <div className="bg-brownsecondary w-full  flex  justify-center relative">
        <img
          src="/flower-secondary.svg"
          alt=""
          className="absolute -bottom-0 -right-16 z-20 -rotate-90 fill-secondary h-48 hidden lg:block"
        />
        <div className="flex flex-grow flex-col  items-center max-w-[80%]">
          <div className="flex flex-col lg:flex-row gap-5 w-full  items-center  justify-between py-10 border-b-2 border-secondary">
            <h4 className="font-poynterDispNarrow font-bold text-4xl  text-secondary">
              Ma façon de vous accompagner
            </h4>

            <Button to="/mes-accompagnements" label="Mes accompagnements" />
          </div>
          <div className=" py-10 grid grid-cols-1 lg:grid-cols-2 gap-3 border-b-2 border-secondary">
            <div className="lg:w-[80%]">
              <p className="text-2xl text-secondary font-poynterDispNarrow mb-6">
                Mon point de vue est que la naturopathie permet d’apprendre à
                mieux se connaître.
              </p>
              <p className="text-xl text-secondary mb-6">
                En prenant le temps de comprendre, d’écouter les signes envoyés
                par son propre corps, on parvient à identifier ce qui lui est
                bon ou mauvais.
              </p>
              <p className="text-xl text-secondary ">
                Bien entendu, cela peut demander du temps et surtout un
                investissement personnel.
              </p>
            </div>
            <div className="w-[80%]">
              <p className="text-2xl text-secondary font-poynterDispNarrow mb-6">
                En tant que naturopathe, je suis là pour vous accompagner sur ce
                chemin du mieux-être, grâce à divers outils naturels :
              </p>
              <ul className="list-disc text-xl pl-6 text-secondary">
                <li>Alimentation</li>
                <li>Mouvement</li>
                <li>Techniques réflexes</li>
                <li>Phytologie</li>
                <li>Techniques respiratoires</li>
              </ul>
            </div>
          </div>
          <div className="max-w-[80%] my-5">
            <p className="text-2xl font-poynterDisp font-semibold text-secondary">
              Mais c’est vous qui serez acteur de votre vie, vous qui
              travaillerez à garder ou retrouver l’énergie et le bien-être !
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
