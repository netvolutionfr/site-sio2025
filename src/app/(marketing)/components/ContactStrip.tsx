import Link from 'next/link'

export default function ContactStrip() {
    return (
        <section className="container py-12">
            <div className="rounded border p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-4">
                <div className="grow">
                    <h2 className="text-xl md:text-2xl font-semibold">Des questions ? Envie de nous rencontrer&nbsp;?</h2>
                    <p className="mt-2 text-sm text-gray-700">
                        Écrivez-nous ou réservez votre venue lors de nos journées portes ouvertes.
                    </p>
                </div>
                <div className="flex gap-3">
                    <Link href="/contact" className="px-4 py-2 rounded bg-sky-600 text-white">
                        Nous contacter
                    </Link>
                    <Link href="/portes-ouvertes" className="px-4 py-2 rounded border">
                        Portes ouvertes
                    </Link>
                </div>
            </div>
        </section>
    )
}