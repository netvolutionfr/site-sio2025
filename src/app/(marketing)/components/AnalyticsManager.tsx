'use client'
import { useEffect, useRef } from 'react'
import { loadAnalytics } from '@/lib/analytics'

const KEY = 'consent-v1'

export default function AnalyticsManager() {
    const loadedRef = useRef(false)

    function checkAndLoad() {
        try {
            const raw = localStorage.getItem(KEY)
            if (!raw) return
            const parsed = JSON.parse(raw)
            if (parsed?.accepted === true && !loadedRef.current) {
                loadAnalytics()
                loadedRef.current = true
            }
        } catch {
            // ignore
        }
    }

    useEffect(() => {
        // 1) Au montage
        checkAndLoad()

        // 2) Quand le consentement change dans CET onglet
        const onCustom = () => checkAndLoad()
        window.addEventListener('consent:changed', onCustom)

        // 3) Quand le consentement change dans UN AUTRE onglet
        const onStorage = (e: StorageEvent) => {
            if (e.key === KEY) checkAndLoad()
        }
        window.addEventListener('storage', onStorage)

        return () => {
            window.removeEventListener('consent:changed', onCustom)
            window.removeEventListener('storage', onStorage)
        }
    }, [])

    return null
}