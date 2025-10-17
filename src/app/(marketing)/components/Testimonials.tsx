type Testimonial = {
    quote: string
    author: string
    role: string
}

const data: Testimonial[] = [
    {
        quote: 'Le BTS SIO m’a permis de découvrir le développement back-end et de signer une alternance dès la 2e année.',
        author: 'Aïcha, promo 2024',
        role: 'Développeuse junior (SLAM)'
    },
    {
        quote: 'Grâce aux projets réseau et sécurité, j’ai trouvé un poste de technicien systèmes dès l’obtention du diplôme.',
        author: 'Lucas, promo 2023',
        role: 'Technicien systèmes & réseaux (SISR)'
    },
    {
        quote: 'L’accompagnement à l’orientation et les JPO m’ont aidé à clarifier mon projet d’études.',
        author: 'Nina, Terminale invitée',
        role: 'Fut. étudiante'
    }
]

export default function Testimonials() {
    return (
        <section className="container py-12">
            <h2 className="text-2xl font-semibold">Ils en parlent</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
                {data.map((t, i) => (
                    <figure key={i} className="p-5 border rounded h-full flex flex-col">
                        <blockquote className="text-sm text-gray-800 grow">« {t.quote} »</blockquote>
                        <figcaption className="mt-4 text-sm">
                            <span className="font-medium">{t.author}</span>
                            <span className="text-gray-600"> — {t.role}</span>
                        </figcaption>
                    </figure>
                ))}
            </div>
        </section>
    )
}