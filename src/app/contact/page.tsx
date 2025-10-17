'use client'
import { useActionState } from 'react'
import { submitContact } from './actions'

export default function ContactPage() {
    const [state, action, pending] = useActionState(submitContact, { ok:false })

    return (
        <section className="container py-12">
            <h1 className="text-3xl font-bold">Nous contacter</h1>
            <form action={action} className="mt-6 grid gap-4 max-w-xl">
                <label className="block">
                    <span>Nom*</span>
                    <input name="name" required className="mt-1 w-full border rounded p-2"/>
                </label>
                <label className="block">
                    <span>Email*</span>
                    <input type="email" name="email" required className="mt-1 w-full border rounded p-2"/>
                </label>
                <label className="block">
                    <span>Message*</span>
                    <textarea name="message" required className="mt-1 w-full border rounded p-2" rows={6}/>
                </label>
                {/* Honey-pot */}
                <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
                <button disabled={pending} className="px-4 py-2 rounded bg-sky-600 text-white">
                    {pending ? 'Envoi…' : 'Envoyer'}
                </button>
                {state.ok && <p className="text-green-700">Merci ! Nous revenons vers vous rapidement.</p>}
            </form>
        </section>
    )
}