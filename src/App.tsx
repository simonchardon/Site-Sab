import { Route, Routes } from "react-router";
import { Header } from "./components/Header";
import { Home } from "./pages/Home";
import { Who } from "./pages/Who";
import { MyAccompaniment } from "./pages/MyAccompaniment";
import { Book } from "./pages/Book";
import { Contact } from "./pages/Contact";
import { Footer } from "./components/Footer";

export const App = () => {
  return (
    <div className="bg-secondary min-h-screen font-poynter">
      <Header />
      <div className="pt-30">
        <Routes>
          <Route index element={<Home />} />
          <Route path="qui-suis-je" element={<Who />} />
          <Route path="mes-accompagnements" element={<MyAccompaniment />} />
          <Route path="rendez-vous-tarifs" element={<Book />} />
          <Route path="contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};
