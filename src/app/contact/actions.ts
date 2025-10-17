'use server'
import { headers } from 'next/headers'

export async function submitContact(prevState: any, formData: FormData) {
    const name = String(formData.get('name')||'').trim()
    const email = String(formData.get('email')||'').trim()
    const message = String(formData.get('message')||'').trim()
    const hp = String(formData.get('website')||'') // honey-pot
    if (hp) return { ok:false, error:'spam' }
    if (!name || !email || !message) return { ok:false, error:'missing' }

    // Exemple : envoyez vers un mailer interne / webhook académique
    // await fetch(process.env.WEBHOOK_URL!, { method:'POST', body: JSON.stringify({ name, email, message, ip: anonymize(headers()) }) })

    return { ok:true }
}