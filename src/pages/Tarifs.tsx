// src/pages/Tarifs.tsx
import { Button } from "../components/Button";

export const Tarifs = () => {
  const massages = [
    {
      title: "Massage assis minute (30 minutes)",
      price: "30 €",
      description:
        "Massage détente du dos et des bras pour un moment de lâcher prise immédiat. (Sur chaise de massage)",
    },
    {
      title: "Drainage lymphatique (1H)",
      price: "60 €",
      description:
        "Avec également un moment d’échanges avant et après la séance, vous serez installé(e) confortablement sur une table de massage.",
    },
    {
      title: "Drainage jambes lourdes (1H)",
      price: "60 €",
      description: "",
    },
  ];

  const naturopathie = [
    {
      title: "Bilan de naturopathie (environ 1H30)",
      price: "60 €",
      description:
        "Le bilan naturopathique est un moment d’échanges où je vais vous poser de nombreuses questions sur votre hygiène de vie (alimentation, activités physiques, gestion du stress et des émotions, sommeil, ...). Il va me permettre de trouver la cause de votre problématique et ainsi de vous proposer des solutions.",
    },
    {
      title: "Séance de suivi en naturopathie",
      price: "50 €",
      description:
        "À votre convenance, la ou les séances de suivi permettent d’ajuster et d’approfondir les conseils donnés lors du bilan naturopathique.",
    },
    {
      title: "Séance de réflexologie plantaire (1H)",
      price: "55 €",
      description:
        "Un moment d’échanges est prévu avant et après la séance afin de répondre au mieux à vos besoins. (Échange pris en compte dans la durée de la séance.)",
    },
    {
      title: "Forfait 3 séances de réflexologie plantaire",
      price: "145 €",
      description:
        "Selon votre problématique (ou par simple envie de votre part !) plusieurs séances pourront vous être conseillées.",
    },
  ];

  return (
    <div className="w-full flex flex-col items-center bg-secondary text-primary relative overflow-hidden">
      <img
        src="/flower-primary.svg"
        alt=""
        className="absolute top-10 -left-10 rotate-90  h-40 hidden lg:block "
      />

      <div className="flex flex-col items-center justify-center bg-[url(/Logo secondary.png)] bg-contain bg-no-repeat py-20 w-full relative">
        <h1 className="text-5xl font-poynterDispNarrow font-bold mb-5">
          Mes tarifs
        </h1>
        <p className="text-2xl max-w-[800px] text-center">
          Retrouvez ici l’ensemble des prestations, pour un accompagnement
          global vers votre bien-être.
        </p>
      </div>

      <div className="bg-brownsecondary text-secondary w-full flex flex-col items-center py-20 px-4 relative overflow-hidden">
        <img
          src="/flower-secondary.svg"
          alt=""
          className="absolute top-10 right-0 rotate-180 opacity-50 h-40 hidden lg:block"
        />
        <img
          src="/flower-secondary.svg"
          alt=""
          className="absolute bottom-10 left-0  opacity-50 h-40 hidden lg:block"
        />
        <div className="max-w-[1000px] w-full relative z-10">
          <h2 className="text-4xl font-poynterDispNarrow mb-10 text-center">
            Naturopathie & Réflexologie
          </h2>
          <div className="flex flex-col gap-10">
            {naturopathie.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-3 border-b border-secondary pb-6"
              >
                <div className="flex justify-between flex-wrap">
                  <h3 className="text-2xl font-semibold">{item.title}</h3>
                  <span className="text-2xl font-bold">{item.price}</span>
                </div>
                {item.description && (
                  <p className="text-lg text-secondary/90">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center mt-12">
            <p className="text-3xl text-secondary mb-4 text-center">
              Vous souhaitez offrir un bon cadeau ?
            </p>
            <p className="text-xl text-center">
              N’hésitez pas à me contacter (mail ou téléphone)
            </p>
          </div>
        </div>
      </div>

      <div className="bg-secondary text-primary w-full flex flex-col items-center py-20 px-4 relative overflow-hidden">
        <img
          src="/flower-primary.svg"
          alt=""
          className="absolute top-10 right-0 rotate-180  opacity-50 h-40 hidden lg:block"
        />
        <img
          src="/flower-primary.svg"
          alt=""
          className="absolute bottom-10 left-0  opacity-50 h-40 hidden lg:block"
        />
        <div className="max-w-[1000px] w-full relative z-10">
          <h2 className="text-4xl font-poynterDispNarrow mb-10 text-center">
            Massages & Drainages
          </h2>
          <div className="flex flex-col gap-10">
            {massages.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-3 border-b border-primary/30 pb-6"
              >
                <div className="flex justify-between flex-wrap">
                  <h3 className="text-2xl font-semibold">{item.title}</h3>
                  <span className="text-2xl font-bold">{item.price}</span>
                </div>
                {item.description && (
                  <p className="text-lg text-primary/80">{item.description}</p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-xl text-primary/80 mb-4">
              Paiements acceptés : chèque, espèces ou carte bancaire.
            </p>
            <p className="text-xl text-primary/80 mb-4">
              Certaines mutuelles remboursent partiellement ou totalement les
              prestations. Renseignez-vous auprès de votre organisme.
            </p>
            <p className="text-xl text-primary/80 italic">
              Je vous invite à consulter le récapitulatif donné par le{" "}
              <a
                href="https://syndicat-naturopathie.fr/"
                target="_blank"
                rel="noopener"
                className="font-bold "
              >
                Syndicat des Professionnels de la Naturopathie
              </a>{" "}
              (SNP)
            </p>
          </div>
        </div>
      </div>

      <div className="bg-brownprimary text-secondary w-full flex justify-center py-20 relative">
        <img
          src="/flower-secondary.svg"
          alt=""
          className="absolute top-0 right-0 rotate-180 opacity-50 h-40 hidden lg:block"
        />
        <div className="flex flex-col items-center relative z-10">
          <p className="text-3xl font-poynterDisp font-semibold text-center mb-8 max-w-[700px]">
            Offrez-vous un moment pour vous, ou à partager avec ceux que vous
            aimez.
          </p>
          <Button label="Prenez rendez-vous !" to="/contact" />
        </div>
      </div>
    </div>
  );
};
