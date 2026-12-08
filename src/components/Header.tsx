import { faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { Link } from "react-router";
import { Navigation } from "./Navigation";

export const Header = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<header className="w-full bg-primary fixed z-50">
			<div className="h-24 lg:h-28 flex items-center px-4 lg:px-[5%] justify-between">
				<Link
					to="/"
					className="flex items-center gap-3 lg:gap-4 text-text-secondary"
				>
					<img
						src="/Logo header.png"
						alt=""
						className="w-12 lg:w-[72px] border-r-2 border-text-secondary pr-3 lg:pr-4"
					/>
					<span className="font-poynterDispNarrow whitespace-nowrap text-3xl sm:text-4xl">
						À l’écoute des maux
					</span>
					<span className="hidden 2xl:block border-l border-text-secondary/50 pl-4 text-lg italic">
						Réflexologie plantaire · Valdahon
					</span>
				</Link>
				<div className="hidden xl:block">
					<Navigation />
				</div>
				<button
					type="button"
					aria-label="Ouvrir le menu"
					aria-expanded={isMenuOpen}
					onClick={() => setIsMenuOpen(!isMenuOpen)}
					className="xl:hidden rounded-full h-12 w-12 flex items-center justify-center transition-all ease-in hover:bg-gray-200/10 cursor-pointer"
				>
					<FontAwesomeIcon
						icon={faBars}
						className="text-3xl text-text-secondary"
					/>
				</button>
			</div>
			<div
				className={`xl:hidden overflow-hidden border-t border-text-secondary/10 transition-all duration-300 ease-in-out ${
					isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
				}`}
			>
				<Navigation onLinkClick={() => setIsMenuOpen(false)} />
			</div>
		</header>
	);
};
