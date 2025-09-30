import { InfoSection } from "../components/InfoSection";

const infos = [
	{
		title: " L’alimentation",
		description:
			"Premier aspect sur lequel il est important de travailler pour garder ou retrouver la santé.",
	},
	{
		title: " Le mouvement",
		description:
			"Indispensable à la vitalité, le mouvement stimule les fonctions corporelles et contribue au bien-être physique et mental.",
	},
	{
		title: " La gestion du stress et des émotions",
		description:
			"Grâce à des techniques comme la cohérence cardiaque, la sophrologie ou la méditation, vous apprenez à mieux gérer le stress et à retrouver votre calme intérieur.",
	},
	{
		title: " La Phytologie",
		description:
			"Les plantes offrent un soutien naturel et efficace pour accompagner le corps dans ses besoins. (infusions, huiles essentielles…)",
	},
	{
		title: " Les techniques reflexes",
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
					<div className="flex-grow  flex justify-center my-8 lg:my-0 mx-3  ">
						<div className="flex flex-col items-center justify-center max-w-[470px]">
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
								C'est faire le choix, au quotidien, de prendre soin de son
								corps, de son esprit de ses émotions, de les nourrir de
								l’essentiel.
							</p>
							<p className="mt-5 text-primary/80 text-xl">
								Le naturopathe propose alors des solutions naturelles, des
								outils qu'il adapte à chacun.
							</p>
						</div>
					</div>
					<div className="flex-grow max-w-[55%] h-[800px] hidden lg:block w-4/6 bg-[url(/home.jpg)] bg-cover bg-center image-triangle"></div>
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
					<div className="flex w-full  items-center  justify-between py-10 border-b-2 border-secondary">
						<h4 className="font-poynterDispNarrow font-bold text-4xl  text-secondary">
							Mes outils pour votre bien-être global
						</h4>

						<div className="px-6 py-2  bg-secondary font-poynterDisp font-bold text-3xl text-primary border border-primary  rounded-full">
							Mes accompagnements
						</div>
					</div>
					<div className=" py-10 grid grid-cols-2 gap-3 border-b-2 border-secondary">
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
		</div>
	);
};
