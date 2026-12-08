import { Link } from "react-router";

const links = [
	{ to: "/#reflexologie", label: "La réflexologie" },
	{ to: "/#seance", label: "La séance" },
	{ to: "/#tarifs", label: "Tarifs" },
	{ to: "/#qui-suis-je", label: "Qui suis-je ?" },
];

export const Navigation = ({ onLinkClick }: { onLinkClick?: () => void }) => {
	return (
		<nav aria-label="Navigation principale">
			<ul className="flex flex-col xl:flex-row xl:items-center gap-2 xl:gap-7 p-5 xl:p-0 text-text-secondary text-xl">
				{links.map((link) => (
					<li key={link.to}>
						<Link
							onClick={onLinkClick}
							to={link.to}
							className="block py-2 xl:py-0 hover:opacity-80"
						>
							{link.label}
						</Link>
					</li>
				))}
				<li className="mt-2 xl:mt-0">
					<Link
						onClick={onLinkClick}
						to="/#contact"
						className="inline-block bg-secondary text-primary font-semibold rounded-full px-6 py-2.5 hover:bg-white"
					>
						Prendre rendez-vous
					</Link>
				</li>
			</ul>
		</nav>
	);
};
