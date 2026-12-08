import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Home } from "./pages/Home";
import { MentionsLegales } from "./pages/MentionLegal";

export const ScrollToTop = () => {
	const { pathname, hash } = useLocation();

	// biome-ignore lint/correctness/useExhaustiveDependencies: because
	useEffect(() => {
		if (hash) {
			document
				.getElementById(hash.slice(1))
				?.scrollIntoView({ behavior: "smooth" });
			return;
		}
		window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
	}, [pathname, hash]);

	return null;
};

export const App = () => {
	return (
		<div className="bg-secondary min-h-screen font-poynter text-ink flex flex-col overflow-hidden">
			<Header />
			<ScrollToTop />
			<div className="pt-24 lg:pt-28 flex flex-col flex-grow">
				<Routes>
					<Route index element={<Home />} />
					<Route path="mention-legal" element={<MentionsLegales />} />
					{/* Anciennes pages : redirigées vers la section correspondante */}
					<Route
						path="qui-suis-je"
						element={<Navigate to="/#qui-suis-je" replace />}
					/>
					<Route
						path="mes-accompagnements"
						element={<Navigate to="/#reflexologie" replace />}
					/>
					<Route path="tarifs" element={<Navigate to="/#tarifs" replace />} />
					<Route path="contact" element={<Navigate to="/#contact" replace />} />
					<Route path="*" element={<Navigate to="/" replace />} />
				</Routes>
			</div>
			<Footer />
		</div>
	);
};
