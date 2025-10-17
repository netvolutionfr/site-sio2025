import type { Metadata } from "next";
import "./globals.css";
import Header from "@/app/(marketing)/components/Header";
import Footer from "@/app/(marketing)/components/Footer";
import ConsentBanner from "@/app/(marketing)/components/ConsentBanner";
import AnalyticsManager from "@/app/(marketing)/components/AnalyticsManager";

export const metadata: Metadata = {
    title: "BTS SIO – [Nom de l’établissement]",
    description: "Découvre le BTS SIO (SISR/SLAM) : programme, débouchés, stages, admissions.",
    metadataBase: new URL("https://exemple-lycee.fr"),
    openGraph: {
        title: "BTS SIO – [Nom de l’établissement]",
        description: "Forme-toi aux métiers de l’IT et de la cybersécurité.",
        url: "https://exemple-lycee.fr/",
        siteName: "[Nom de l’établissement]",
        images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
    alternates: { canonical: "https://exemple-lycee.fr/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="fr">
        <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />

        {/* Composants CLIENT montés dans un layout serveur, sans passer de fonctions */}
        <AnalyticsManager />
        <ConsentBanner />
        </body>
        </html>
    );
}