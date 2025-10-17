'use client'
import { useEffect, useState } from 'react'

const KEY = 'consent-v1'

export default function ConsentBanner() {
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        try {
            const raw = localStorage.getItem(KEY)
            if (!raw) setVisible(true)
        } catch {
            setVisible(true)
        }
    }, [])

    if (!visible) return null

    function setConsent(accepted: boolean) {
        localStorage.setItem(
            KEY,
            JSON.stringify({ accepted, version: 1, timestamp: new Date().toISOString() })
        )
        // Notifier les autres onglets/composants
        window.dispatchEvent(new Event('consent:changed'))
        setVisible(false)
    }

    return (
        <div className="fixed inset-x-0 bottom-0 z-50 bg-white border-t">
            <div className="container py-4 flex flex-col md:flex-row gap-3 md:items-center">
                <p className="text-sm">
                    Nous utilisons des cookies de mesure d’audience pour améliorer le site.
                    Vous pouvez retirer votre consentement à tout moment. Consultez la{' '}
                    <a href="/politique-cookies" className="underline">politique cookies</a>.
                </p>
                <div className="ms-auto flex gap-2">
                    <button onClick={() => setConsent(false)} className="px-3 py-2 border rounded">Refuser</button>
                    <button onClick={() => setConsent(true)} className="px-3 py-2 rounded bg-sky-600 text-white">Accepter</button>
                </div>
            </div>
        </div>
    )
}