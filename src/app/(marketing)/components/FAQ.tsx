export default function FAQ() {
    return (
        <section className="container py-12">
            <h2 className="text-2xl font-semibold">Questions fréquentes</h2>
            <div className="mt-4 space-y-4">
                <details className="p-4 border rounded">
                    <summary className="font-medium">Quelle différence entre SISR et SLAM ?</summary>
                    <p className="mt-2 text-sm">SISR : infra & réseaux. SLAM : conception/développement & données. Les deux intègrent la cybersécurité.</p>
                </details>
                <details className="p-4 border rounded">
                    <summary className="font-medium">Y a-t-il des stages ?</summary>
                    <p className="mt-2 text-sm">Oui, en 1re et 2e année selon l’organisation de l’établissement.</p>
                </details>
            </div>
        </section>
    )
}