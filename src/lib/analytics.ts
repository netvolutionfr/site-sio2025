let loaded = false

export function loadAnalytics() {
    if (loaded) return
    // Exemple Google Analytics (gtag) — à adapter (Matomo, etc.)
    const s1 = document.createElement('script')
    s1.async = true
    s1.src = 'https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX'

    const s2 = document.createElement('script')
    s2.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXX', { anonymize_ip: true });
  `
    document.head.append(s1, s2)
    loaded = true
}