'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import clsx from 'clsx'

export default function Header() {
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8)
        onScroll()
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    function toggle() { setOpen(v => !v) }
    function close() { setOpen(false) }

    const navItems = [
        { href: '/', label: 'Accueil' },
        { href: '/portes-ouvertes', label: 'Portes ouvertes' },
        { href: '/contact', label: 'Contact' },
        { href: '/mentions-legales', label: 'Mentions légales' }
    ]

    return (
        <>
            {/* Skip link */}
            <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:top-3 focus:left-3 bg-white border rounded px-3 py-2">
                Aller au contenu
            </a>

            <header className={clsx(
                'sticky top-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 transition-shadow',
                scrolled && 'shadow-sm'
            )}>
                <div className="container flex items-center gap-4 py-3">
                    <Link href="/" aria-label="Accueil – BTS SIO" className="flex items-center gap-2">
                        <Image src="/icon.png" width={32} height={32} alt="" />
                        <span className="font-semibold">BTS SIO</span>
                    </Link>

                    <nav className="ms-auto hidden md:flex items-center gap-6" aria-label="Navigation principale">
                        {navItems.map(it => (
                            <Link key={it.href} href={it.href} className="hover:underline underline-offset-4">
                                {it.label}
                            </Link>
                        ))}
                        <Link href="/portes-ouvertes" className="px-3 py-2 rounded bg-sky-600 text-white">
                            JPO
                        </Link>
                    </nav>

                    {/* Mobile toggle */}
                    <button
                        onClick={toggle}
                        className="ms-auto md:hidden inline-flex items-center justify-center p-2 border rounded"
                        aria-controls="menu-mobile"
                        aria-expanded={open}
                        aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
                    >
                        {/* Icon burger / close */}
                        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                            {open ? (
                                <path d="M18.3 5.7L12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7 4.3 4.3l6.3 6.3 6.3-6.3z" />
                            ) : (
                                <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile drawer */}
                <div
                    id="menu-mobile"
                    className={clsx('md:hidden border-t', open ? 'block' : 'hidden')}
                >
                    <nav className="container py-2" aria-label="Navigation mobile">
                        <ul className="flex flex-col">
                            {navItems.map(it => (
                                <li key={it.href}>
                                    <Link
                                        href={it.href}
                                        onClick={close}
                                        className="block px-2 py-3"
                                    >
                                        {it.label}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link href="/portes-ouvertes" onClick={close} className="block px-2 py-3 font-medium">
                                    Portes ouvertes
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>
            </header>
        </>
    )
}