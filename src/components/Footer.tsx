import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router";

export const Footer = () => {
	return (
		<footer className="bg-primary text-secondary w-full px-[5%] py-7 flex flex-col lg:flex-row items-center justify-between gap-4 text-lg">
			<span className="flex items-center gap-3">
				<img src="/Logo header.png" alt="" className="w-9 h-9" />À l’écoute des
				maux · Réflexologie plantaire à Valdahon
			</span>
			<div className="flex items-center gap-6">
				<a
					href="https://www.instagram.com/a_lecoute_des_maux_3/"
					target="_blank"
					rel="noopener"
					aria-label="Instagram"
				>
					<FontAwesomeIcon
						icon={faInstagram as IconDefinition}
						className="text-2xl"
					/>
				</a>
				<Link to="/mention-legal" className="underline">
					Mentions légales
				</Link>
			</div>
		</footer>
	);
};
