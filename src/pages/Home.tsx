import type React from "react";
import { Link } from "react-router";

/** Ancres des sections, utilisées par la navigation (/#…). */
const SECTION_IDS = {
	accueil: "accueil",
	reflexologie: "reflexologie",
	seance: "seance",
	tarifs: "tarifs",
	quiSuisJe: "qui-suis-je",
	contact: "contact",
};

const PHONE = "06 99 69 81 83";
const PHONE_LINK = "tel:+33699698183";
const EMAIL = "alecoutedesmaux@outlook.com";
const INSTAGRAM = "https://www.instagram.com/a_lecoute_des_maux_3/";

type DandelionColor = "brown" | "primary" | "secondary";

/**
 * Décoration pissenlit. La tige part du coin bas-gauche du SVG
 * (bas-droit si `flip`) : la placer contre un bord d'écran, une bordure
 * de section ou un cadre photo.
 */
const Dandelion: React.FC<{
	color: DandelionColor;
	flip?: boolean;
	className: string;
}> = ({ color, flip = false, className }) => (
	<img
		src={`/flower-${color}.svg`}
		alt=""
		aria-hidden="true"
		className={`absolute pointer-events-none select-none h-auto ${flip ? "flip-x" : ""} ${className}`}
	/>
);

const benefits = [
	{
		title: "Détente profonde et lâcher-prise",
		text: "Libère le stress, l’anxiété et les tensions à l’origine de nombreux troubles : irritabilité, tensions musculaires, troubles du sommeil, troubles digestifs, eczéma…",
	},
	{
		title: "Régulation du système nerveux",
		text: "Un rééquilibrage en douceur pour retrouver calme intérieur, sommeil réparateur et énergie au quotidien.",
	},
	{
		title: "Circulation sanguine et lymphatique",
		text: "Favorise l’élimination des toxines et renforce le système immunitaire.",
	},
];

const steps = [
	{
		title: "Un temps d’échange",
		text: "Nous prenons le temps de parler de vos besoins, de vos attentes et de votre état du moment.",
	},
	{
		title: "Le soin réflexe",
		text: "Installé(e) confortablement sur la table de soin, vous vous laissez aller pendant que je travaille les zones réflexes de vos pieds.",
	},
	{
		title: "Un retour en douceur",
		text: "Nous échangeons sur vos ressentis et, si besoin, sur le rythme des séances à venir. Durée totale : environ 1 h.",
	},
];

const contraindications = [
	"problème cardiaque récent (moins de 6 mois) ;",
	"phlébite, thrombose ou autres risques circulatoires majeurs ;",
	"premier trimestre de grossesse ;",
	"traumatisme, inflammation ou infection des pieds (mycose, verrue…) ;",
	"opération récente au niveau des pieds.",
];

const openingHours = [
	["Lundi", "09h00 – 19h00"],
	["Mardi", "09h00 – 19h00"],
	["Mercredi", "Fermé"],
	["Jeudi", "09h00 – 19h00"],
	["Vendredi", "09h00 – 19h00"],
	["Samedi", "09h00 – 13h00"],
	["Dimanche", "Fermé"],
];

const sectionTitle = "font-poynterDisp font-bold text-primary leading-tight";
const eyebrow =
	"uppercase tracking-[0.18em] text-brownprimary text-base lg:text-lg";

export const Home = () => {
	return (
		<main className="w-full">
			{/* Accueil */}
			<section
				id={SECTION_IDS.accueil}
				className="relative overflow-hidden px-5 lg:px-[8%] pt-14 pb-20 lg:pt-24 lg:pb-28 flex flex-col items-center text-center gap-5 lg:gap-6"
			>
				<Dandelion
					color="brown"
					className="-left-8 -bottom-4 w-24 lg:w-56 opacity-35"
				/>
				<Dandelion
					color="primary"
					flip
					className="-right-0.5 top-3 lg:top-10 w-24 lg:w-52 opacity-45"
				/>
				<Dandelion
					color="brown"
					flip
					className="hidden lg:block right-[14%] -bottom-0.5 w-20 opacity-30"
				/>

				<img
					src="/Logo main.svg"
					alt="À l’écoute des maux"
					className="relative w-full max-w-[340px] lg:max-w-[640px] mb-2"
				/>
				<p className={`relative ${eyebrow}`}>
					Sabrina Monnot · Réflexologue à Valdahon
				</p>
				<h1 className="relative font-poynterDisp font-semibold text-primary text-5xl lg:text-7xl leading-none">
					La réflexologie plantaire,{" "}
					<span className="text-brownprimary">un temps pour vous</span>
				</h1>
				<p className="relative text-lg lg:text-2xl leading-relaxed max-w-2xl">
					Je vous accueille avec douceur, écoute et bienveillance. Par des
					pressions précises sur les zones réflexes de vos pieds, la
					réflexologie aide le corps à retrouver son équilibre et apaise les
					tensions.
				</p>
				<div className="relative flex flex-col sm:flex-row gap-3 w-full sm:w-auto mt-1">
					<Link
						to="/#contact"
						className="bg-brownprimary text-white rounded-full px-8 py-4 text-xl font-semibold hover:bg-brownprimary/90"
					>
						Prendre rendez-vous
					</Link>
					<Link
						to="/#tarifs"
						className="border-2 border-primary text-primary rounded-full px-7 py-3.5 text-xl hover:bg-primary/5"
					>
						Séance d’1 h · 55 €
					</Link>
				</div>
				<p className="relative text-muted text-lg">Sur rendez-vous · {PHONE}</p>
			</section>

			{/* Citation */}
			<section className="relative overflow-hidden bg-brownprimary text-secondary px-6 lg:px-[10%] py-9 lg:py-12">
				<Dandelion
					color="secondary"
					flip
					className="-right-0.5 -bottom-0.5 w-20 lg:w-32 opacity-30"
				/>
				<blockquote className="relative">
					<p className="font-poynterDisp font-semibold text-2xl lg:text-4xl leading-snug">
						« Le pied est la carte du corps ; toucher le pied, c’est parler au
						corps tout entier. »
					</p>
					<footer className="mt-2 text-right text-lg lg:text-xl">
						Eunice D. Ingham
					</footer>
				</blockquote>
			</section>

			{/* La réflexologie */}
			<section
				id={SECTION_IDS.reflexologie}
				className="relative overflow-hidden px-5 lg:px-[10%] py-14 lg:py-24 flex flex-col lg:flex-row gap-10 lg:gap-16 items-center"
			>
				<Dandelion
					color="primary"
					className="-left-1 -bottom-1 w-40 lg:w-56 opacity-25"
				/>
				<div className="relative flex-1 flex flex-col gap-5">
					<h2 className={`${sectionTitle} text-4xl lg:text-5xl`}>
						Qu’est-ce que la réflexologie plantaire ?
					</h2>
					<p className="text-lg lg:text-xl leading-relaxed">
						Une technique manuelle ancestrale, issue des principes de la
						médecine traditionnelle chinoise. Elle repose sur l’existence de
						zones réflexes situées sur les pieds, correspondant à tous les
						organes, glandes et parties du corps.
					</p>
					<p className="text-lg lg:text-xl leading-relaxed">
						Par des mouvements précis de pression sur ces zones, je stimule la
						circulation de l’énergie vitale et active le processus
						d’autoguérison du corps, sur les désordres physiques, émotionnels ou
						énergétiques.
					</p>
					<p className="text-lg lg:text-xl leading-relaxed">
						Pratiquée à titre préventif ou pour soulager une problématique
						ciblée, c’est aussi un moment privilégié pour se détendre et se
						recentrer.
					</p>
				</div>
				<div className="relative flex-1 flex justify-center w-full">
					<img
						src="/table.jpeg"
						alt="Le cabinet de réflexologie et sa table de soin"
						className="w-full max-w-[460px] aspect-square object-cover rounded-[32px] lg:rounded-[40px]"
					/>
				</div>
			</section>

			{/* Bienfaits */}
			<section className="bg-brownsecondary text-white px-5 lg:px-[10%] py-14 lg:py-20">
				<div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b-2 border-secondary pb-6">
					<h2 className="font-poynterDisp font-bold text-4xl lg:text-5xl">
						Les bienfaits de la réflexologie
					</h2>
					<p className="text-lg lg:text-xl max-w-xl leading-relaxed">
						Elle s’adresse à tous, sans limite d’âge, et s’adapte aux besoins de
						chacun. Chaque séance est individualisée.
					</p>
				</div>
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-7 mt-10">
					{benefits.map((benefit) => (
						<div
							key={benefit.title}
							className="bg-secondary text-ink rounded-3xl p-7 lg:p-8 flex flex-col gap-3"
						>
							<h3 className="font-poynterDisp font-semibold text-2xl lg:text-3xl text-primary">
								{benefit.title}
							</h3>
							<p className="text-lg leading-relaxed">{benefit.text}</p>
						</div>
					))}
				</div>
			</section>

			{/* Séance */}
			<section
				id={SECTION_IDS.seance}
				className="relative overflow-hidden px-5 lg:px-[10%] py-14 lg:py-24 flex flex-col gap-10 lg:gap-12"
			>
				<Dandelion
					color="brown"
					flip
					className="-right-8 top-2 lg:top-8 w-20 lg:w-40 opacity-30"
				/>
				<div className="relative flex flex-col gap-3">
					<p className={eyebrow}>Comment ça se passe</p>
					<h2 className={`${sectionTitle} text-4xl lg:text-5xl`}>
						Le déroulement d’une séance
					</h2>
				</div>
				<ol className="relative grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
					{steps.map((step, index) => (
						<li
							key={step.title}
							className="border-t-2 border-primary pt-5 flex flex-col gap-2"
						>
							<span className="font-poynterDisp text-5xl lg:text-6xl leading-none text-brownprimary">
								{String(index + 1).padStart(2, "0")}
							</span>
							<h3 className="font-poynterDisp font-semibold text-2xl lg:text-3xl text-primary">
								{step.title}
							</h3>
							<p className="text-lg leading-relaxed">{step.text}</p>
						</li>
					))}
				</ol>
			</section>

			{/* Tarifs */}
			<section
				id={SECTION_IDS.tarifs}
				className="relative overflow-hidden bg-primary text-secondary px-5 lg:px-[10%] py-14 lg:py-24 flex flex-col lg:flex-row gap-10 lg:gap-14"
			>
				<Dandelion
					color="secondary"
					className="-left-9 -bottom-5 w-24 lg:w-44 opacity-20"
				/>
				<div className="relative lg:w-1/3 flex flex-col gap-4">
					<h2 className="font-poynterDisp font-bold text-4xl lg:text-5xl">
						Tarifs
					</h2>
					<p className="text-lg lg:text-xl leading-relaxed">
						Paiements acceptés : chèque, espèces ou carte bancaire.
					</p>
					<p className="text-lg lg:text-xl leading-relaxed">
						Certaines mutuelles remboursent partiellement ou totalement les
						séances. Renseignez-vous auprès de votre organisme.
					</p>
					<div className="mt-2 border-2 border-dashed border-secondary rounded-3xl px-6 py-5">
						<p className="font-poynterDisp font-semibold text-2xl">
							Offrir un bon cadeau ?
						</p>
						<p className="text-lg mt-1">Contactez-moi par mail ou téléphone.</p>
					</div>
				</div>
				<div className="relative flex-1 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
					<div className="bg-secondary text-ink rounded-3xl p-8 lg:p-9 flex flex-col gap-3">
						<p className="uppercase tracking-[0.14em] text-brownprimary">
							Séance individuelle
						</p>
						<h3 className="font-poynterDisp font-semibold text-3xl text-primary">
							Réflexologie plantaire · 1 h
						</h3>
						<p className="font-poynterDisp font-bold text-6xl leading-none text-brownprimary">
							55 €
						</p>
						<p className="text-lg leading-relaxed">
							Un moment d’échange est prévu avant et après la séance, compris
							dans la durée.
						</p>
					</div>
					<div className="bg-brownprimary text-white rounded-3xl p-8 lg:p-9 flex flex-col gap-3">
						<p className="uppercase tracking-[0.14em]">Forfait</p>
						<h3 className="font-poynterDisp font-semibold text-3xl">
							3 séances de réflexologie
						</h3>
						<p className="font-poynterDisp font-bold text-6xl leading-none">
							145 €
						</p>
						<p className="text-lg leading-relaxed">
							Selon votre problématique (ou par simple envie !), plusieurs
							séances peuvent vous être conseillées.
						</p>
					</div>
				</div>
			</section>

			{/* Contre-indications */}
			<section className="px-5 lg:px-[10%] py-14 lg:py-20 flex flex-col lg:flex-row gap-8 lg:gap-12">
				<div className="flex-1 flex flex-col gap-3">
					<h2 className={`${sectionTitle} text-3xl lg:text-4xl`}>
						Les contre-indications
					</h2>
					<p className="text-lg">
						La réflexologie plantaire est déconseillée en cas de :
					</p>
					<ul className="list-disc pl-6 text-lg leading-loose">
						{contraindications.map((item) => (
							<li key={item}>{item}</li>
						))}
					</ul>
				</div>
				<div className="flex-1 self-center bg-note rounded-3xl p-7 lg:p-8">
					<p className="text-lg lg:text-xl leading-relaxed">
						<strong>Important :</strong> la réflexologie plantaire ne remplace
						pas un suivi médical. Elle le complète, sans diagnostic ni
						prescription, et sans jamais modifier un traitement en cours.
					</p>
				</div>
			</section>

			{/* Qui suis-je */}
			<section
				id={SECTION_IDS.quiSuisJe}
				className="bg-cream px-5 lg:px-[10%] py-14 lg:py-24 flex flex-col lg:flex-row gap-10 lg:gap-16 items-center"
			>
				<div className="relative w-full max-w-[400px]">
					<img
						src="/sab.jpeg"
						alt="Portrait de Sabrina Monnot"
						className="w-full aspect-[3/4] object-cover rounded-3xl"
					/>
					<Dandelion
						color="brown"
						flip
						className="hidden lg:block right-full bottom-12 w-28 opacity-60"
					/>
				</div>
				<div className="flex-1 flex flex-col gap-4">
					<p className={eyebrow}>Qui suis-je ?</p>
					<h2 className={`${sectionTitle} text-4xl lg:text-6xl`}>
						Sabrina Monnot
					</h2>
					<p className="text-lg lg:text-xl leading-relaxed">
						Praticienne en réflexologie plantaire, formée au centre NATUROFORM à
						Mathay. Passionnée par le vivant et profondément connectée à la
						nature, je trouve dans chaque balade un apaisement et une source
						d’énergie.
					</p>
					<p className="text-lg lg:text-xl leading-relaxed">
						Après plusieurs années dans le secteur industriel, j’ai choisi de
						créer un espace où l’écoute, la bienveillance et la présence à
						l’instant sont essentielles.
					</p>
					<p className="bg-white rounded-2xl px-5 py-4 text-lg max-w-xl">
						Également <strong>naturopathe certifiée</strong>, j’enrichis mes
						séances de mes compétences en naturopathie.
					</p>
				</div>
			</section>

			{/* Contact */}
			<section
				id={SECTION_IDS.contact}
				className="relative overflow-hidden flex flex-col lg:flex-row"
			>
				<Dandelion
					color="primary"
					flip
					className="lg:hidden -right-0.5 top-3 w-20 opacity-40"
				/>
				<Dandelion
					color="primary"
					className="hidden lg:block -left-8 -bottom-4 w-36 opacity-40"
				/>
				<div className="relative flex-1 px-5 lg:pl-[10%] lg:pr-[5%] py-14 lg:py-20 flex flex-col gap-7">
					<h2 className="font-poynterDisp font-bold text-brownprimary text-4xl lg:text-5xl">
						Prendre rendez-vous
					</h2>
					<div className="flex flex-col gap-2 text-lg lg:text-xl border-b-2 border-brownprimary pb-6">
						<p>
							<strong>Adresse :</strong> 14, rue de la Gare – 25800 Valdahon
						</p>
						<p>
							<strong>Téléphone :</strong>{" "}
							<a href={PHONE_LINK} className="text-brownprimary">
								{PHONE}
							</a>
						</p>
						<p>
							<strong>Mail :</strong>{" "}
							<a
								href={`mailto:${EMAIL}`}
								className="text-brownprimary break-all"
							>
								{EMAIL}
							</a>
						</p>
					</div>
					<dl className="grid grid-cols-2 gap-x-6 gap-y-1 text-lg max-w-md">
						{openingHours.map(([day, hours]) => (
							<div key={day} className="contents">
								<dt>{day}</dt>
								<dd>{hours}</dd>
							</div>
						))}
					</dl>
					<div className="flex flex-col sm:flex-row flex-wrap gap-3">
						<a
							href={PHONE_LINK}
							className="bg-brownprimary text-white rounded-full px-8 py-4 text-xl text-center hover:bg-brownprimary/90"
						>
							Appeler
						</a>
						<a
							href={INSTAGRAM}
							target="_blank"
							rel="noopener"
							className="border-2 border-brownprimary text-brownprimary rounded-full px-7 py-3.5 text-xl text-center"
						>
							Instagram · a_lecoute_des_maux_3
						</a>
					</div>
				</div>
				<div className="flex-1 min-h-[240px] lg:min-h-[480px] bg-[url(/bureau.jpeg)] bg-cover bg-center lg:image-triangle" />
			</section>
		</main>
	);
};
