import type { IConfig } from 'next-sitemap'
export default {
    siteUrl: 'https://exemple-lycee.fr',
    generateRobotsTxt: true,
    exclude: ['/api/*']
} satisfies IConfig