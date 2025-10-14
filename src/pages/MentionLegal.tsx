export const MentionsLegales = () => {
  return (
    <main className="min-h-screen bg-secondary py-12 px-4">
      <div className="mx-auto max-w-3xl">
        <header className="mb-6">
          <h1 className="text-3xl font-extrabold text-primary">
            Mentions légales
          </h1>
          <p className="mt-2 text-sm text-primary">
            Site vitrine — À l'écoute des maux
          </p>
          <a
            href="https://alecoutedesmaux.fr"
            className="inline-block mt-4 text-sm font-medium text-indigo-600 hover:underline"
          >
            alecoutedesmaux.fr
          </a>
        </header>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-primary">
            1. Présentation du site
          </h2>
          <p className="mt-2 text-primary leading-relaxed">
            Le présent site internet, accessible à l’adresse{" "}
            <strong>https://alecoutedesmaux.fr</strong>, est un site
            <strong> vitrine</strong> présentant les activités de naturopathie
            de <strong>À l’écoute des maux</strong>.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-primary">
            2. Éditeur du site
          </h2>
          <dl className="mt-3 grid grid-cols-1 gap-2 text-primary">
            <div>
              <dt className="font-medium">Raison sociale</dt>
              <dd>À L'ÉCOUTE DES MAUX — Sabrina Monnot</dd>
            </div>
            <div>
              <dt className="font-medium">Forme juridique</dt>
              <dd>Entrepreneur individuel — Micro-entreprise</dd>
            </div>
            <div>
              <dt className="font-medium">Activité</dt>
              <dd>Naturopathie (Code APE 96.09Z)</dd>
            </div>
            <div>
              <dt className="font-medium">Adresse</dt>
              <dd>Valdahon, France</dd>
            </div>
            <div>
              <dt className="font-medium">SIREN / SIRET</dt>
              <dd>933 269 094 — 933 269 094 00019</dd>
            </div>
            <div>
              <dt className="font-medium">Numéro de TVA intracommunautaire</dt>
              <dd>FR70933269094</dd>
            </div>
            <div>
              <dt className="font-medium">Responsable de la publication</dt>
              <dd>Sabrina Monnot</dd>
            </div>
            <div>
              <dt className="font-medium">Contact</dt>
              <dd>
                {/* Remplacez par l'adresse e‑mail ou le lien vers votre formulaire de contact */}
                <a
                  href="mailto:contact@exemple.com"
                  className="text-indigo-600 hover:underline"
                >
                  contact@exemple.com
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-primary">3. Hébergeur</h2>
          <p className="mt-2 text-primary">
            Informations d’hébergement :{" "}
            <span className="font-medium">à renseigner</span>.
            <br />
            (Dès que vous avez choisi un hébergeur, remplacez ce texte par le
            nom, l’adresse et le contact de l’hébergeur.)
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-primary">
            4. Propriété intellectuelle
          </h2>
          <p className="mt-2 text-primary leading-relaxed">
            L’ensemble du contenu présent sur le site{" "}
            <strong>alecoutedesmaux.fr</strong> — textes, images, logos,
            graphismes — est la propriété exclusive de{" "}
            <strong>À l’écoute des maux</strong>, sauf mention contraire. Toute
            reproduction, représentation, modification ou utilisation, totale ou
            partielle, sans autorisation préalable écrite, est interdite.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-primary">
            5. Données personnelles
          </h2>
          <p className="mt-2 text-primary leading-relaxed">
            Le site <strong>À l’écoute des maux</strong> ne collecte aucune
            donnée personnelle. Il ne comporte aucun formulaire d’inscription ni
            de contact et n’utilise pas de cookies à des fins de suivi ou
            d’analyse.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-primary">
            6. Limitation de responsabilité
          </h2>
          <p className="mt-2 text-primary leading-relaxed">
            L’éditeur du site s’efforce d’assurer l’exactitude des informations
            publiées. Toutefois, il ne peut garantir l’absence d’erreurs, ni la
            disponibilité ininterrompue du site. L’utilisateur s’engage à
            utiliser les informations fournies à ses propres risques.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-primary">
            7. Droit applicable
          </h2>
          <p className="mt-2 text-primary leading-relaxed">
            Les présentes mentions sont régies par le droit français.
          </p>
          <p className="mt-1 text-primary text-sm">
            En cas de litige, les tribunaux français seront seuls compétents.
          </p>
        </section>

        <footer className="mt-8 border-t pt-4 text-sm text-primary">
          <p>Dernière mise à jour : 14 octobre 2025</p>
        </footer>
      </div>
    </main>
  );
};
