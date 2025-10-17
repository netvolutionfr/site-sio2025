export default function FeatureCards() {
    const features = [
        {
            title: 'Deux parcours complémentaires',
            desc: 'SISR (systèmes & réseaux) et SLAM (développement & données), avec un socle cybersécurité commun.',
            icon: (
                <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
                    <path d="M12 2l8 4v6c0 5-3.5 9.7-8 10-4.5-.3-8-5-8-10V6l8-4zM7 9h10v2H7V9z" />
                </svg>
            )
        },
        {
            title: 'Projets concrets',
            desc: 'Travail en mode projet, stack moderne, outillage DevOps de base et bonnes pratiques pro.',
            icon: (
                <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
                    <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z" />
                </svg>
            )
        },
        {
            title: 'Insertion & poursuite',
            desc: 'Débouchés variés et passerelles vers l’alternance, licences pro ou écoles d’ingénieurs.',
            icon: (
                <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
                    <path d="M12 3l9 6-9 6-9-6 9-6zm0 8.7l6.9-4.6L12 2.9 5.1 7.1 12 11.7zM4 14h16v2H4v-2zm0 4h10v2H4v-2z" />
                </svg>
            )
        },
        {
            title: 'Accompagnement individualisé',
            desc: 'Suivi régulier, ateliers d’orientation, préparation aux certifications et à Parcoursup.',
            icon: (
                <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
                    <path d="M12 12a5 5 0 100-10 5 5 0 000 10zm-7 9v-1a7 7 0 0114 0v1H5z" />
                </svg>
            )
        }
    ]

    return (
        <section className="container py-12">
            <h2 className="text-2xl font-semibold">Pourquoi choisir le BTS SIO ?</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {features.map((f, i) => (
                    <article key={i} className="p-5 border rounded h-full">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded bg-gray-100" aria-hidden="true">{f.icon}</div>
                            <h3 className="font-medium">{f.title}</h3>
                        </div>
                        <p className="mt-3 text-sm text-gray-700">{f.desc}</p>
                    </article>
                ))}
            </div>
        </section>
    )
}