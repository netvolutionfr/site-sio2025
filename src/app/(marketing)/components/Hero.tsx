export default function Hero() {
    return (
        <section className="container py-16">
            <div className="max-w-2xl">
                <h1 className="text-4xl md:text-5xl font-bold">BTS SIO — SLAM</h1>
                <p className="mt-4 text-lg">
                    Deux parcours complémentaires pour les métiers du support, des réseaux, du développement et de la cybersécurité.
                </p>
                <div className="mt-6 flex gap-3">
                    <a href="/portes-ouvertes" className="px-5 py-3 rounded bg-sky-600 text-white">Portes ouvertes</a>
                    <a href="/contact" className="px-5 py-3 rounded border">Nous contacter</a>
                </div>
            </div>
        </section>
    )
}