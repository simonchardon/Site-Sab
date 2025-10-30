import { Button } from "../components/Button";
import { InfoSection } from "../components/InfoSection";

const infos = [
  {
    title: " L’alimentation",
    description:
      "Premier aspect sur lequel il est important de travailler pour maintenir ou retrouver la santé.",
  },
  {
    title: " Le mouvement",
    description:
      "Indispensable à la vitalité, le mouvement stimule les fonctions corporelles et contribue au bien-être physique et mental.",
  },
  {
    title: " La gestion du stress et des émotions",
    description:
      "Grâce à des techniques telles que la cohérence cardiaque, la sophrologie ou la méditation, vous apprenez à mieux gérer le stress et à retrouver votre calme intérieur.",
  },
  {
    title: " La phytologie",
    description:
      "Les plantes offrent un soutien naturel et efficace pour accompagner le corps dans ses besoins (infusions, huiles essentielles…).",
  },
  {
    title: " Les techniques réflexes",
    description:
      "La réflexologie plantaire agit par pressions sur des zones spécifiques des pieds pour rétablir l’équilibre du corps et apaiser les tensions.",
  },
  {
    title: " La respiration",
    description:
      "Une respiration consciente et maîtrisée permet de mieux oxygéner le corps, d’apaiser le mental et de renforcer l’énergie vitale.",
  },
];

export const Home = () => {
  return (
    <div className="w-full">
      <div className="flex ">
        <div className=" flex flex-grow  bg-[url(/Logo secondary.png)]">
          <div className="flex-grow  flex justify-center  mx-3  ">
            <div className="flex flex-col items-center justify-center max-w-[550px]">
              <img src="/Logo main.svg" alt="" />
              <p className="mt-5 text-primary text-2xl">
                Je vous accueille avec douceur, écoute et bienveillance dans un
                espace où vous pourrez prendre un temps pour vous, en toute
                confiance. Je vous accompagne grâce à la
                <span className="font-bold"> naturopathie</span>, une approche
                globale qui aide le corps à retrouver son équilibre de façon
                naturelle.
              </p>
              <p className="mt-5 text-primary/80 text-xl ">
                À travers des méthodes douces telles que l’alimentation, la
                respiration ou la gestion du stress, je vous guide vers plus de
                vitalité, d’harmonie et de sérénité au quotidien.
              </p>
              <p className="mt-5 text-primary/80 text-xl">
                Chaque accompagnement est construit sur mesure, dans le respect
                de votre rythme, de vos besoins et de votre unicité.
              </p>
              <p className="mt-5 mb-5 text-primary/80 text-xl">
                Prendre soin de soi n’est pas un luxe, c’est un premier pas vers
                un mieux-être durable.
              </p>
            </div>
          </div>
          <div className="flex-grow max-w-[55%] h-[800px] hidden lg:block w-4/6 bg-[url(/home.jpg)] bg-cover bg-center image-triangle relative">
            <img
              src="/flower-secondary.svg"
              alt=""
              className="absolute top-4 -right-12 rotate-180 h-48"
            />
            <div className="absolute bottom-[20%] right-[25%] ">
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
            « La santé est un capital précieux qu’il faut constamment alimenter
            avec de bonnes actions »
          </p>
          <p className="text-end text-xl">Kheira Chakor</p>
        </div>
      </div>
      <div className="bg-brownsecondary w-full  flex  justify-center">
        <div className="flex flex-grow flex-col  items-center max-w-[80%]">
          <div className="flex flex-col lg:flex-row gap-5 w-full  items-center  justify-between py-10 border-b-2 border-secondary">
            <h4 className="font-poynterDispNarrow font-bold text-4xl  text-secondary">
              Mes outils pour votre bien-être global
            </h4>

            <Button to="/mes-accompagnements" label="Mes accompagnements" />
          </div>
          <div className=" py-10 grid grid-cols-1 lg:grid-cols-2 gap-3 border-b-2 border-secondary">
            {infos.map((item) => (
              <InfoSection key={item.title} {...item} />
            ))}
          </div>
          <div className="max-w-[80%] my-5">
            <p className="text-2xl font-poynterDisp font-semibold text-secondary">
              Selon vos besoins, d’autres approches peuvent être intégrées pour
              un accompagnement sur mesure.
            </p>
          </div>
        </div>
      </div>
      <div className="bg-secondary flex justify-center mb-24 relative ">
        <img
          src="/flower-primary.svg"
          alt=""
          className="absolute -bottom-30 -left-16 z-20  fill-secondary h-48 hidden lg:block"
        />
        <div className="mt-12 min-w-[80%] max-w-[80%] grid grid-cols-1 xl:grid-cols-2 gap-32">
          <div className="flex flex-col gap-6 items-center">
            <h4 className="font-poynterDispNarrow text-5xl text-primary font-semibold">
              Sabrina Monnot
            </h4>
            <div className="relative min-h-[600px] w-[500px] h-full bg-[url(/home-img.jpeg)] bg-cover bg-center ">
              <div className="inset-x-0 absolute -bottom-6 flex justify-center">
                <div className="w-[80%] z-40 ">
                  <Button label="Qui suis-je ?" to="qui-suis-je" />
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6 relative">
            <img
              src="/flower-primary.svg"
              alt=""
              className="absolute -bottom-64  -right-30 z-20  h-48 -rotate-90 hidden lg:block"
            />
            <h4 className="font-poynterDispNarrow text-5xl text-primary font-semibold">
              Mon rôle de naturopathe
            </h4>
            <div className="xl:border-y border-primary xl:min-h-[600px] py-5 flex flex-col justify-around">
              <div>
                <p className="text-primary text-3xl font-poynterDispNarrow">
                   Mon objectif :
                </p>
                <p className="text-primary text-xl">
                  J’accompagne celles et ceux qui souhaitent comprendre
                  l’origine de leurs troubles et devenir acteur de leur santé
                  avec des méthodes naturelles, vers plus de vitalité et un mode
                  de vie équilibré.
                </p>
                <p className="text-primary text-xl">
                  C’est ensemble que nous trouverons les clés de votre bien
                  être.
                </p>
              </div>
              <div>
                <p className="text-primary text-3xl font-poynterDispNarrow">
                   Important :
                </p>
                <p className="text-primary text-xl">
                  La naturopathie ne remplace pas un suivi médical. Elle le
                  complète, sans diagnostic ni prescription, et sans interférer
                  avec un traitement en cours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
