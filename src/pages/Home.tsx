export const Home = () => {
  return (
    <div className="w-full">
      <div className="flex mt-6">
        <div className="flex flex-grow justify-center bg-[url(/Logo secondary.png)]">
          <div className="flex flex-col flex-grow max-w-[470px]">
            <img src="/Logo main.png" alt="" />
            <p className="mt-5 text-primary text-2xl">
              Vous accompagne avec des méthodes naturelles en{" "}
              <span className="font-bold">
                naturopathie, réflexologie plantaire et drainage lymphatique
              </span>
              , pour retrouver équilibre et bien-être durable.
            </p>
            <p className="mt-5 text-primary/80 text-xl ">
              La naturopathie n'a rien de magique, c’est un art de vivre, une
              hygiène de vie qui demande volonté, assiduité, soif d’apprendre.
            </p>
            <p className="mt-5 text-primary/80 text-xl">
              C'est faire le choix, au quotidien, de prendre soin de son corps,
              de son esprit de ses émotions, de les nourrir de l’essentiel.
            </p>
            <p className="mt-5 text-primary/80 text-xl">
              Le naturopathe propose alors des solutions naturelles, des outils
              qu'il adapte à chacun.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
