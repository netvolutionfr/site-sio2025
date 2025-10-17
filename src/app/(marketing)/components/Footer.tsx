'use client'
import Link from 'next/link'

export default function Footer() {
    function resetConsent() {
        if (typeof window === 'undefined') return
        localStorage.removeItem('consent-v1')
        // Envoie un événement pour que ConsentBanner se réaffiche
        window.dispatchEvent(new Event('consent:changed'))
        alert('Vos préférences cookies ont été réinitialisées. Le bandeau s’affichera à nouveau.')
    }

    return (
        <footer className="mt-16 border-t bg-gray-50" aria-label="Pied de page du site">
            <div className="container py-10 grid gap-8 md:grid-cols-4">
                {/* Bloc établissement */}
                <div className="col-span-2">
                    <h2 className="font-semibold text-lg">BTS SIO — [Nom de l’établissement]</h2>
                    <p className="mt-2 text-sm text-gray-700 leading-relaxed">
                        Formations <strong>SISR</strong> & <strong>SLAM</strong>, projets numériques, sécurité
                        et accompagnement vers l’emploi ou la poursuite d’études.
                    </p>
                    <address className="not-italic mt-4 text-sm text-gray-700">
                        [Adresse de l’établissement] <br />
                        [Code postal] [Ville] <br />
                        Tél. :{" "}
                        <a href="tel:+33XXXXXXXXX" className="underline hover:text-sky-600">
                            +33 X XX XX XX XX
                        </a>
                        <br />
                        Email :{" "}
                        <a href="mailto:contact@exemple.fr" className="underline hover:text-sky-600">
                            contact@exemple.fr
                        </a>
                    </address>
                </div>

                {/* Bloc liens utiles */}
                <div>
                    <h3 className="font-medium text-gray-900">Liens utiles</h3>
                    <ul className="mt-3 space-y-2 text-sm text-gray-700">
                        <li>
                            <Link href="/portes-ouvertes" className="hover:underline">
                                Portes ouvertes
                            </Link>
                        </li>
                        <li>
                            <Link href="/contact" className="hover:underline">
                                Contact
                            </Link>
                        </li>
                        <li>
                            <Link href="/mentions-legales" className="hover:underline">
                                Mentions légales
                            </Link>
                        </li>
                        <li>
                            <Link href="/politique-confidentialite" className="hover:underline">
                                Politique de confidentialité
                            </Link>
                        </li>
                        <li>
                            <Link href="/politique-cookies" className="hover:underline">
                                Politique cookies
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Bloc réseaux sociaux */}
                <div>
                    <h3 className="font-medium text-gray-900">Suivez-nous</h3>
                    <ul className="mt-3 space-y-2 text-sm text-gray-700">
                        <li>
                            <a
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Page LinkedIn"
                                className="hover:underline"
                            >
                                LinkedIn
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Chaîne YouTube"
                                className="hover:underline"
                            >
                                YouTube
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Compte Instagram"
                                className="hover:underline"
                            >
                                Instagram
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Bande inférieure */}
            <div className="border-t bg-white">
                <div className="container py-4 flex flex-col md:flex-row gap-3 text-xs text-gray-600 justify-between items-center">
                    <p>
                        © {new Date().getFullYear()} [Nom de l’établissement]. Tous droits réservés.
                    </p>

                    <button
                        onClick={resetConsent}
                        className="underline underline-offset-4 hover:text-sky-600"
                        aria-label="Gérer mes préférences de cookies"
                    >
                        Gérer mes préférences cookies
                    </button>
                </div>
            </div>
        </footer>
    )
}