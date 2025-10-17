export default function Seo() {
    const jsonLd = {
        '@context':'https://schema.org',
        '@type':'EducationalOrganization',
        name:'BTS SIO – [Nom de l’établissement]',
        url:'https://exemple-lycee.fr/',
        address:{ '@type':'PostalAddress', streetAddress:'[Adresse]', addressLocality:'[Ville]', postalCode:'[Code]' },
        sameAs:['https://www.linkedin.com/school/...']
    }
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
}