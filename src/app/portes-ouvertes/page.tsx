import { generateICS } from './generate-ics'

export const metadata = { title: 'Portes ouvertes – BTS SIO' }

const events = [
    { title: 'JPO – Matinée', start: '2025-12-06T09:00:00+01:00', end: '2025-12-06T12:30:00+01:00', location: '[Adresse]' },
    { title: 'JPO – Après-midi', start: '2026-02-08T13:30:00+01:00', end: '2026-02-08T17:00:00+01:00', location: '[Adresse]' }
]

export default function Page() {
    const ics = generateICS(events)
    return (
        <section className="container py-12">
            <h1 className="text-3xl font-bold">Portes ouvertes</h1>
            <ul className="mt-6 space-y-3">
                {events.map((e, i) => (
                    <li key={i} className="p-4 border rounded">
                        <p className="font-medium">{e.title}</p>
                        <p className="text-sm">{new Date(e.start).toLocaleString('fr-FR')} – {new Date(e.end).toLocaleString('fr-FR')}</p>
                        <p className="text-sm">{e.location}</p>
                    </li>
                ))}
            </ul>
            <a
                href={`data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`}
                download="portes-ouvertes.ics"
                className="inline-block mt-6 px-4 py-2 bg-sky-600 text-white rounded"
            >
                Ajouter à mon calendrier (.ics)
            </a>
        </section>
    )
}