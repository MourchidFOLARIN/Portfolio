import { SITE_URL } from './site.js'

export const OG_IMAGE = `${SITE_URL}/assets/img/og-image.jpg?v=2`

const person = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Person',
            '@id': `${SITE_URL}/#person`,
            name: 'Mourchid FOLARIN',
            alternateName: ['Mourchid Folarin', 'FOLARIN Mourchid'],
            url: `${SITE_URL}/`,
            image: `${SITE_URL}/assets/img/mourchid-hero.webp`,
            jobTitle: 'Cybersécurité offensive & Backend — en formation vers le DevSecOps',
            description:
                "Cybersécurité offensive et développeur backend, en formation vers le DevSecOps. Étudiant en Licence 3 Informatique & Télécoms à l'INSTI (UNSTIM), Co-fondateur & CEO de Sophtera, président du Digital Innovation Club INSTI.",
            email: 'mailto:mourchidolawale@gmail.com',
            address: { '@type': 'PostalAddress', addressLocality: 'Lokossa', addressCountry: 'BJ' },
            alumniOf: {
                '@type': 'CollegeOrUniversity',
                name: 'INSTI Lokossa — Université Nationale des Sciences, Technologies, Ingénierie et Mathématiques (UNSTIM)',
            },
            worksFor: { '@type': 'Organization', name: 'Sophtera' },
            knowsAbout: ['Cybersécurité offensive', 'Pentest', 'Sécurité web', 'OWASP', 'PHP', 'Laravel', 'IoT', 'Réseaux', 'Linux', 'DevSecOps'],
            knowsLanguage: ['fr', 'en'],
            sameAs: ['https://github.com/MourchidFOLARIN', 'https://www.linkedin.com/in/mourchid-folarin-60b711374/'],
        },
        {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            url: `${SITE_URL}/`,
            name: 'Mourchid FOLARIN',
            inLanguage: 'fr',
            author: { '@id': `${SITE_URL}/#person` },
        },
    ],
}

// Titre et description de chaque page (repris de l'ancien site)
export const seo = {
    '/': {
        title: 'Mourchid FOLARIN — Cybersécurité offensive & Backend, en formation vers le DevSecOps | Portfolio officiel',
        description:
            "Portfolio officiel de Mourchid FOLARIN : cybersécurité offensive & backend, en formation vers le DevSecOps. Étudiant en Licence 3 Informatique & Télécoms à l'INSTI Lokossa, Co-fondateur & CEO de Sophtera.",
        keywords:
            'Mourchid FOLARIN, Mourchid Folarin, FOLARIN Mourchid, Cybersécurité offensive, Développeur Backend, DevSecOps, Laravel, PHP, IoT, Réseaux, Linux, OWASP, Pentest, Bénin, INSTI Lokossa, Sophtera',
        ogTitle: 'Mourchid FOLARIN | Cybersécurité offensive & Backend — en formation vers le DevSecOps',
        ogDescription:
            "Étudiant en Licence 3 d'Informatique & Télécoms (INSTI Lokossa). Cybersécurité offensive et backend, en formation vers le DevSecOps (Docker, CI/CD, pipelines).",
        jsonLd: person,
    },
    '/a-propos': {
        title: 'À Propos | Mourchid FOLARIN — Cybersécurité offensive & Backend, vers le DevSecOps',
        description:
            "Découvrez le profil de Mourchid FOLARIN, étudiant en Licence 3 Informatique & Télécoms à l'INSTI Lokossa : cybersécurité offensive et backend, en formation vers le DevSecOps.",
    },
    '/competences': {
        title: 'Compétences Techniques | Mourchid FOLARIN — Backend, Cybersécurité, Réseaux',
        description:
            'Compétences techniques de Mourchid FOLARIN : PHP, Laravel, API REST, OWASP Top 10, Secure Coding, Linux, TCP/IP, Wireshark, Python Machine Learning, et formation en cours vers le DevSecOps (Docker, CI/CD, sécurisation de pipelines).',
    },
    '/projets': {
        title: 'Projets & Réalisations | Mourchid FOLARIN — Backend, Cybersécurité, Réseaux',
        description:
            'Découvrez les 16 projets de Mourchid FOLARIN : architecture Backend Laravel, sécurité API, laboratoires CTF, prédiction IA, systèmes IoT et plateformes collaboratives.',
    },
    '/parcours': {
        title: 'Mon Parcours & Leadership | Mourchid FOLARIN',
        description:
            'Parcours académique, leadership étudiant, engagements associatifs et formation en cours vers le DevSecOps de Mourchid FOLARIN — INSTI Lokossa, Sophtera, Digital Innovation Club.',
    },
    '/distinctions': {
        title: 'Compétitions, Distinctions & Certifications | Mourchid FOLARIN',
        description:
            'Podiums, hackathons nationaux, challenges CTF et certifications de Mourchid FOLARIN : CSCTF 2026 (27ᵉ place), finaliste du Hackathon Cursor × DevDay26, CADEV 2026, Technova Challenge, EPITNET Hackathon, HackByIFRI, MIABE, GENEB, Opération Nova CTF.',
    },
    '/contact': {
        title: 'Contact & Rendez-vous | Mourchid FOLARIN',
        description:
            'Contactez Mourchid FOLARIN pour vos opportunités professionnelles, projets en freelance, développement Backend Laravel, audit applicatif ou réservez un créneau en direct via Cal.com.',
    },
    '/404': {
        title: 'Page introuvable | Mourchid FOLARIN',
        description: "Cette page n'existe pas ou a été déplacée.",
        noindex: true,
    },
}
