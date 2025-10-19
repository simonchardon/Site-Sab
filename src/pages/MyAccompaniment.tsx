import { AccSection } from "../components/AccSection";
import { Button } from "../components/Button";

export const MyAccompaniment = () => {
  return (
    <div className="flex flex-col flex-grow">
      <div className="flex items-center justify-center ">
        <div className="flex flex-col lg:flex-row items-center justify-between  w-full lg:w-[70%] lg:mt-8 lg:h-40 gap-10 p-5 lg:p-0">
          <p className="text-3xl text-primary font-poynterDispNarrow lg:max-w-[50%]">
            Je suis là pour vous accompagner sur ce chemin du mieux-être, grâce
            à divers outils naturels.
          </p>
          <Button label="Prendre rendez-vous" to="/contact" />
        </div>
      </div>
      <div className="bg-[url(/bg-plante.jpg)] bg-cover bg-center w-full flex-grow flex relative">
        <img
          src="/flower-primary.svg"
          alt=""
          className="absolute -top-30 -right-16 z-20 -rotate-90 fill-secondary h-48 hidden lg:block"
        />
        <img
          src="/flower-primary.svg"
          alt=""
          className="absolute bottom-30 -left-16 z-20  fill-secondary h-48 hidden lg:block"
        />
        <div className="flex-grow backdrop-blur bg-black/30 flex flex-col items-center gap-5 py-10">
          <AccSection
            title="Naturopathie"
            description="Une médecine traditionnelle reconnue"
          >
            <div>
              <div className="p-10 text-primary flex flex-col gap-10">
                <p className="text-3xl lg:text-5xl font-bold">
                  La naturopathie, c’est quoi ?
                </p>
                <p className="text-xl">
                  L’Organisation mondiale de la santé (OMS) reconnaît la
                  naturopathie comme la troisième médecine traditionnelle au
                  monde, aux côtés de la médecine traditionnelle chinoise et de
                  l’ayurvéda. Elle est complémentaire à la médecine
                  allopathique, mais ne s’y substitue pas.
                </p>
                <p className="text-xl">
                  La naturopathie est avant tout un art de vivre, une hygiène de
                  vie globale qui vise à renforcer les capacités naturelles du
                  corps à se régénérer.
                </p>
                <p className="text-xl">
                  C’est une approche holistique, préventive et individualisée,
                  qui prend en compte la personne dans sa globalité : corps,
                  esprit, émotions, environnement.
                </p>
                <p className="text-xl">
                  Le naturopathe agit comme un éducateur de santé, dont le rôle
                  est de vous guider, vous informer et vous accompagner vers un
                  mode de vie plus sain, plus conscient, plus aligné.
                </p>
              </div>
              <div className="min-h-40 bg-primary/55 text-secondary flex flex-col items-center justify-center">
                <div className="max-w-[80%] my-5">
                  <p className="text-3xl font-poynterDisp font-semibold">
                    « Que ton alimentation soit ta première médecine »
                  </p>
                  <p className="text-end text-xl">Hippocrate</p>
                </div>
              </div>
              <div className="p-10 text-primary flex flex-col gap-10 lg:max-w-[70%]">
                <p className="text-3xl lg:text-5xl font-bold">
                  Les 5 piliers de la naturopathie :
                </p>
                <div>
                  <p className="text-2xl font-bold"> Le vitalisme</p>
                  <p className="text-xl">
                    La croyance en une force vitale présente en chacun de nous,
                    capable de maintenir ou de rétablir la santé si elle est
                    soutenue naturellement.
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold"> Le causalisme</p>
                  <p className="text-xl">
                    Il s’agit de chercher la cause profonde d’un déséquilibre
                    plutôt que de simplement masquer les symptômes.
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold"> L’hygiénisme</p>
                  <p className="text-xl">
                    C’est l’art de vivre en accord avec la nature : bien manger,
                    bien respirer, bien dormir, bien penser… L’hygiène de vie
                    devient un outil de transformation.
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold"> L’humorisme</p>
                  <p className="text-xl">
                    La santé repose sur la qualité des liquides du corps (sang,
                    lymphe, liquides cellulaires). Lorsque ces « humeurs » sont
                    surchargées de toxines, le corps ne peut plus fonctionner de
                    manière optimale.
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold"> L’holisme</p>
                  <p className="text-xl">
                    Chaque personne est considérée dans sa globalité : physique,
                    mentale, émotionnelle, énergétique, environnementale et
                    socioculturelle. C’est cette vision complète qui permet un
                    accompagnement sur mesure.
                  </p>
                </div>
              </div>
              <div className="min-h-40 bg-primary/55 text-secondary flex flex-col items-center justify-center">
                <div className="max-w-[80%] my-5">
                  <p className="text-3xl font-poynterDisp font-semibold text-center">
                    L’approche naturopathique s’inspire des principes
                    d’Hippocrate, père de la médecine occidentale.
                  </p>
                </div>
              </div>
              <div className="p-10 text-primary flex flex-col gap-4 ">
                <p className="text-3xl lg:text-5xl font-bold mb-6">
                  Les troubles pouvant être accompagnés :
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Troubles digestifs :
                  </span>{" "}
                  ballonnements, constipation, douleurs intestinales…
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Problèmes de peau :
                  </span>{" "}
                  acné, eczéma, psoriasis…
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Prise ou perte de poids :
                  </span>{" "}
                  variations inexpliquées du poids corporel.
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Troubles du sommeil :
                  </span>{" "}
                  difficultés d’endormissement, réveils nocturnes, sommeil non
                  réparateur.
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Anxiété, stress, fatigue, irritabilité :
                  </span>{" "}
                  baisse d’énergie, nervosité, difficulté à se concentrer.
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Déséquilibres hormonaux :
                  </span>{" "}
                  SPM, ménopause, troubles du cycle.
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Douleurs articulaires :
                  </span>{" "}
                  arthrose, arthrite…
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Troubles du métabolisme :
                  </span>{" "}
                  diabète de type 2, cholestérol…
                </p>
                <p className="text-xl">
                  Elle s’adapte à tous les âges et à toutes les étapes de la
                  vie.
                </p>
              </div>
              <div className="min-h-40 bg-primary/55 text-secondary flex flex-col items-center justify-center">
                <div className="max-w-[80%] my-5">
                  <p className="text-3xl font-poynterDisp font-semibold text-center">
                    Mon objectif : vous aider à devenir acteur de votre santé, à
                    mieux comprendre votre corps et à retrouver un équilibre
                    durable.
                  </p>
                </div>
              </div>
              <div className="p-10 text-primary flex flex-col gap-4 ">
                <p className="text-3xl lg:text-5xl font-bold mb-6">
                  Mon accompagnement en naturopathie :
                </p>
                <p className="text-xl">
                  Lors de nos séances, je vous propose un bilan complet et vous
                  guide pas à pas avec des outils naturels adaptés à votre
                  rythme et à vos besoins :
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                    Rééquilibrage alimentaire
                  </span>
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                    Soutien émotionnel :
                  </span>{" "}
                  stress, sommeil, respiration…
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                    Utilisation de plantes :
                  </span>{" "}
                  phytothérapie, aromathérapie.
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                    Techniques réflexes :
                  </span>{" "}
                  réflexologie plantaire.
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">Exercices :</span>{" "}
                  mouvement, respiration, hygiène de vie globale.
                </p>
              </div>
              <div className="min-h-40 bg-primary/55 text-secondary flex flex-col items-center justify-center">
                <div className="max-w-[80%] my-5">
                  <p className="text-2xl font-poynterDisp font-semibold text-center">
                    <span className="font-bold">Important :</span> Les séances
                    de naturopathie ne se substituent pas à un suivi médical. Un
                    naturopathe ne pose pas de diagnostic, ne prescrit pas de
                    traitement et ne modifie jamais une prescription médicale.
                  </p>
                </div>
              </div>
            </div>
          </AccSection>

          <AccSection
            title="Drainage lymphatique"
            description="L’équilibre immunitaire en douceur"
          >
            <div>
              <div className="p-10 text-primary flex flex-col gap-10">
                <p className="text-3xl lg:text-5xl font-bold">
                  Le drainage lymphatique, c’est quoi ? (Méthode Vodder)
                </p>
                <p className="text-xl">
                  Développée dans les années 1930 par le Dr Emil Vodder, la
                  méthode de drainage lymphatique Vodder repose sur des
                  mouvements doux, des pressions légères et des pompages
                  manuels. L’objectif est de stimuler la circulation de la
                  lymphe pour favoriser la détoxification de l’organisme et
                  renforcer le système immunitaire.
                </p>
                <p className="text-xl">
                  Cette technique est indolore et se pratique sans huile de
                  massage.
                </p>
              </div>
              <div className="min-h-40 bg-primary/55 text-secondary flex flex-col items-center  justify-center">
                <div className="max-w-[80%] my-5">
                  <p className="text-3xl font-poynterDisp font-semibold">
                    « Le système lymphatique est le grand oublié de la santé, et
                    pourtant, c’est le nettoyeur silencieux de notre corps. »
                  </p>
                  <p className="text-end text-xl">
                    Dr. Natasha Campbell-McBride
                  </p>
                </div>
              </div>
              <div className="p-10 text-primary flex flex-col gap-10">
                <p className="text-3xl lg:text-5xl font-bold">
                  La lymphe et le système lymphatique
                </p>
                <p className="text-xl">
                  La lymphe est un liquide clair qui circule lentement dans les
                  vaisseaux lymphatiques, environ 2 à 3 cm par minute, comparé à
                  2 à 3 cm par seconde pour le sang. Sa circulation dépend
                  essentiellement des contractions musculaires et de la
                  respiration.
                </p>
                <p className="text-xl">
                  Elle joue un rôle clé dans l’élimination des déchets : elle
                  draine les excès de liquides, les toxines et les débris
                  cellulaires jusqu’aux ganglions lymphatiques. Ces derniers
                  filtrent la lymphe et y ajoutent des lymphocytes (globules
                  blancs) pour combattre les agents pathogènes.
                </p>
                <p className="text-xl">
                  Le système lymphatique constitue donc une composante
                  essentielle du système immunitaire. Il est composé de
                  vaisseaux, de ganglions, mais aussi d’organes tels que la
                  moelle osseuse, la rate et le thymus. À l’image des systèmes
                  cardiovasculaire ou digestif, il forme un réseau vital à part
                  entière.
                </p>
              </div>
              <div className="p-10 text-primary flex flex-col gap-4 lg:max-w-[70%]">
                <p className="text-3xl lg:text-5xl font-bold mb-6">
                  Les bienfaits du drainage lymphatique
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Rétention d’eau et jambes lourdes
                  </span>
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold"> Œdèmes :</span>{" "}
                  post-opératoires, hormonaux, entorses…
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Cellulite aqueuse :
                  </span>{" "}
                  rétention d’eau, sensation de jambes lourdes.
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Ballonnements et inconfort digestif :
                  </span>{" "}
                  troubles digestifs, gonflement abdominal.
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Peau à problèmes :
                  </span>{" "}
                  acné, rosacée, teint terne…
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Fatigue chronique :
                  </span>{" "}
                  sensation de lourdeur générale, manque d’énergie.
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold"> Stress :</span>{" "}
                  surmenage, besoin de détente profonde.
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Récupération post-effort :
                  </span>{" "}
                  courbatures, tension musculaire.
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Soutien immunitaire :
                  </span>{" "}
                  en période de fatigue ou de convalescence.
                </p>
              </div>
              <div className="min-h-40 bg-primary/55 text-secondary flex flex-col items-center  justify-center">
                <div className="max-w-[80%] my-5">
                  <p className="text-3xl font-poynterDisp font-semibold">
                    « Le corps humain est le meilleur médecin, il sait se guérir
                    lui-même si on l’aide. »
                  </p>
                  <p className="text-end text-xl">Hippocrate</p>
                </div>
              </div>
              <div className="p-10 text-primary flex flex-col gap-4 lg:max-w-[70%]">
                <p className="text-3xl lg:text-5xl font-bold mb-6">
                  Les contre-indications
                </p>
                <p className="mb-6 text-xl">
                  Bien que le drainage lymphatique soit une technique douce et
                  bénéfique, certaines situations médicales nécessitent de la
                  prudence ou une contre-indication formelle.
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Insuffisance cardiaque
                  </span>
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Insuffisance rénale
                  </span>
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold"> Asthme sévère</span>
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Infections aiguës :
                  </span>{" "}
                  bactériennes ou virales.
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Pathologies veineuses aiguës :
                  </span>{" "}
                  phlébite, thrombose…
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Troubles abdominaux aigus
                  </span>
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Infections cutanées
                  </span>
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Hyperthyroïdie non stabilisée
                  </span>
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Hypotension importante
                  </span>
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Maladies malignes évolutives
                  </span>
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Premier trimestre de grossesse
                  </span>
                </p>
              </div>
              <div className="min-h-40 bg-primary/55 text-secondary flex flex-col items-center  justify-center">
                <div className="max-w-[80%] my-5">
                  <p className="text-2xl font-poynterDisp font-semibold text-center">
                    <span className="font-bold">Important:</span> Le drainage
                    lymphatique ne remplace pas un traitement médical, Un
                    naturopathe ne pose pas de diagnostic, ne prescrit pas de
                    traitement, et ne modifie jamais une prescription médicale.
                  </p>
                </div>
              </div>
            </div>
          </AccSection>
          <AccSection
            title="Réflexologie plantaire"
            description="Une médecine traditionnelle reconnue"
          >
            <div>
              <div className="p-10 text-primary flex flex-col gap-10">
                <p className="text-3xl lg:text-5xl font-bold">
                  La réflexologie plantaire, c’est quoi ?
                </p>
                <p className="text-xl">
                  La réflexologie plantaire est une technique manuelle
                  ancestrale issue des principes de la médecine traditionnelle
                  chinoise. Elle repose sur l’existence de zones réflexes
                  situées sur les pieds, correspondant à tous les organes,
                  glandes et parties du corps.
                </p>
                <p className="text-xl">
                  Par des mouvements précis de pression sur ces zones, le
                  réflexologue stimule la circulation de l’énergie vitale, ce
                  qui active le processus d’autoguérison du corps. Ce
                  rééquilibrage agit sur les désordres physiques, émotionnels ou
                  énergétiques.
                </p>
                <p className="text-xl">
                  La réflexologie peut être pratiquée à titre préventif, pour
                  maintenir les capacités naturelles de guérison, ou pour
                  soulager une problématique ciblée. C’est aussi un moment
                  privilégié pour se détendre et se recentrer
                </p>
              </div>
              <div className="min-h-40 bg-primary/55 text-secondary flex flex-col items-center  justify-center">
                <div className="max-w-[80%] my-5">
                  <p className="text-3xl font-poynterDisp font-semibold">
                    « Le pied est la carte du corps ; toucher le pied, c’est
                    parler au corps tout entier. »
                  </p>
                  <p className="text-end text-xl">Eunice D. Ingham</p>
                </div>
              </div>
              <div className="p-10 text-primary flex flex-col gap-4 lg:max-w-[70%]">
                <p className="text-3xl lg:text-5xl font-bold mb-6">
                  Les bienfaits de la réflexologie plantaire{" "}
                </p>
                <p className="mb-6 text-xl">
                  La réflexologie plantaire s’adresse à tous, sans limite d’âge,
                  et s’adapte aux besoins et contraintes spécifiques de chacun.
                  Chaque séance est donc individualisée.
                </p>
                <div>
                  <p className="text-2xl font-bold">
                     Détente profonde et lâcher-prise
                  </p>
                  <p className="text-xl">
                    Élimination du stress, de l’anxiété et des tensions
                    responsables de nombreux troubles : irritabilité, tensions
                    musculaires, troubles du sommeil, troubles digestifs, eczéma
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold">
                     Détente profonde et lâcher-prise
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold">
                     Amélioration de la circulation sanguine et lymphatique
                  </p>
                  <p className="text-xl">
                    Favorisant l’élimination des toxines et renforçant le
                    système immunitaire
                  </p>
                </div>
              </div>
              <div className="min-h-40 bg-primary/55 text-secondary flex flex-col items-center  justify-center">
                <div className="max-w-[80%] my-5">
                  <p className="text-3xl font-poynterDisp font-semibold">
                    « Prendre soin de soi n’est pas un luxe, c’est une
                    nécessité. »
                  </p>
                  <p className="text-end text-xl">Audre Lorde</p>
                </div>
              </div>
              <div className="p-10 text-primary flex flex-col gap-4 lg:max-w-[70%]">
                <p className="text-3xl lg:text-5xl font-bold mb-6">
                  Les contre-indications{" "}
                </p>
                <p className="mb-6 text-xl">
                  Le recours à la réflexologie plantaire est déconseillé en cas
                  de :
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Problème cardiaque récent :
                  </span>{" "}
                  moins de 6 mois.
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Phlébite, thrombose ou autres risques circulatoires
                    majeurs
                  </span>
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Premier trimestre de grossesse
                  </span>
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Traumatisme récent :
                  </span>{" "}
                  inflammation ou infection des pieds (mycose, verrue…)
                </p>
                <p className="text-xl">
                  <span className="text-2xl font-bold">
                     Opération récente :
                  </span>{" "}
                  au niveau des pieds.
                </p>
              </div>
              <div className="min-h-40 bg-primary/55 text-secondary flex flex-col items-center  justify-center">
                <div className="max-w-[80%] my-5">
                  <p className="text-2xl font-poynterDisp font-semibold text-center">
                    <span className="font-bold">Important:</span> Le la
                    réflexologie plantaire ne remplace pas un traitement
                    médical, Un naturopathe ne pose pas de diagnostic, ne
                    prescrit pas de traitement, et ne modifie jamais une
                    prescription médicale.
                  </p>
                </div>
              </div>
            </div>
          </AccSection>

          <p className="text-xl lg:text-3xl text-secondary mt-10 italic text-center">
            Selon vos besoins, d’autres approches peuvent être intégrées pour un
            accompagnement sur mesure.
          </p>
        </div>
      </div>
    </div>
  );
};
