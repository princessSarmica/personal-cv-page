// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    site: 'https://princesssarmica.github.io',
    base: '/personal-cv-page',
    i18n: {
        locales: ["en", "de", "sl"],
        defaultLocale: "en",
    },
    vite: {
        build: {
            // Keeps the cursor pictures inside the styles, so the cursor never
            // changes late while its picture loads.
            assetsInlineLimit: 10240,
        },
    },
});
