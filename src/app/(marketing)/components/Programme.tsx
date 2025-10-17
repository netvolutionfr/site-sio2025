export default function Programme() {
    return (
        <section className="container py-12">
            <h2 className="text-2xl font-semibold">Programme & blocs</h2>
            <div className="mt-6 grid md:grid-cols-3 gap-6">
                <article className="p-4 border rounded">
                    <h3 className="font-semibold">Bloc 1 — Support & services</h3>
                    <p className="mt-2 text-sm">Assistance, mise à disposition de services, présence en ligne, travail en mode projet.</p>
                </article>
                <article className="p-4 border rounded">
                    <h3 className="font-semibold">Bloc 2 — Option</h3>
                    <p className="mt-2 text-sm">SISR : systèmes & réseaux. SLAM : conception & dev d’applications, données.</p>
                </article>
                <article className="p-4 border rounded">
                    <h3 className="font-semibold">Bloc 3 — Cybersécurité</h3>
                    <p className="mt-2 text-sm">DCP/RGPD, identité numérique, équipements & usages, DIC, sécurisation applis.</p>
                </article>
            </div>
            <p className="mt-4 text-xs text-gray-600">Référentiel officiel BTS SIO (2019, session 2022+).</p>
        </section>
    )
}