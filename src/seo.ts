// Text for search engines and AI assistants, built from content.ts when the site is built.
// Browsers with JavaScript never show it (the real site replaces it); Google, Yandex and
// AI crawlers that don't run JavaScript read it as a plain page with the same content.
import { categories, clients, contacts, projectAbout, projects, services, ui, type Lang } from './content.ts'
import { toClassic } from './uzscript.ts'

export const SITE_URL = 'https://daminovs.vercel.app/'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
// Uzbek in the usual spelling (sh, ch, o‘), because that is what people type in search
const say = (v: Record<Lang, string>, l: Lang) => (l === 'uz' ? toClassic(v.uz) : v[l])

const intro: Record<Lang, { h: string; p: string; services: string; works: string; clients: string; contact: string }> = {
  ru: {
    h: 'Достон «Ace» Даминов — графический дизайнер и арт-директор на фрилансе',
    p: 'Графический дизайнер и арт-директор на фрилансе, из Ташкента: беру заказы удалённо со всего Узбекистана и из других стран. Разработка логотипов и фирменного стиля, брендбуки, key visual для рекламных кампаний и фестивалей, 3D-визуализация и 3D-реклама, моушн-дизайн и анимация, сценография и экранная графика для мероприятий, видеопродакшн и AI-контент. Работаю с брендами, банками, агентствами и частными клиентами; разовые задачи и долгие проекты.',
    services: 'Услуги', works: 'Проекты', clients: 'Клиенты', contact: 'Заказать дизайн',
  },
  uz: {
    h: 'Doston «Ace» Daminov — freelance grafik dizayner va art direktor',
    p: 'Freelance grafik dizayner va art direktor (Toshkent): butun O‘zbekiston va boshqa davlatlardan masofadan buyurtma olaman. Logotip va brend yaratish, brendbuk, reklama kampaniyalari va festivallar uchun key visual, 3D vizualizatsiya va 3D reklama, motion dizayn va animatsiya, tadbirlar uchun sahna dizayni va ekran grafikasi, video production va AI kontent. Brendlar, agentliklar va shaxsiy mijozlar bilan, bir martalik va uzoq loyihalarda ishlayman.',
    services: 'Xizmatlar', works: 'Loyihalar', clients: 'Mijozlar', contact: 'Dizayn buyurtma qilish',
  },
  en: {
    h: 'Doston “Ace” Daminov — freelance graphic designer and art director',
    p: 'Freelance graphic designer and art director based in Tashkent, Uzbekistan, working remotely with clients worldwide: logo and brand identity design, brand books, key visuals for ad campaigns and festivals, 3D visualization and 3D ads, motion design and animation, stage design and screen graphics for events, video production and AI content. Available for one-off tasks and long-term projects with brands, agencies and individuals.',
    services: 'Services', works: 'Projects', clients: 'Clients', contact: 'Hire me',
  },
}

const langs: Lang[] = ['ru', 'uz', 'en']

/** Plain HTML of the whole site, in Russian, Uzbek and English */
export function seoHtml(): string {
  const parts = langs.map((l) => {
    const t = intro[l]
    const svc = services.map((s) => `<li><h3>${esc(say(s.title, l))}</h3><p>${esc(say(s.text, l)).replace(/\n/g, ', ')}</p></li>`).join('')
    const dirs = categories
      .map((c) => {
        const items = c.projects
          .map((id) => projects.find((p) => p.id === id))
          .filter((p) => !!p)
          .map((p) => {
            const a = projectAbout[p.id]
            const desc = a ? ` — ${esc(say(a.text, l))}` : ''
            return `<li><strong>${esc(p.client)}: ${esc(say(p.title, l))}</strong> (${esc(say(p.tags, l))})${desc}</li>`
          })
          .join('')
        return `<h3>${esc(say(c.title, l))}</h3><p>${esc(say(c.text, l))}</p><ul>${items}</ul>`
      })
      .join('')
    return `<section lang="${l}"><h${l === 'ru' ? 1 : 2}>${esc(t.h)}</h${l === 'ru' ? 1 : 2}><p>${esc(t.p)}</p><p>${esc(say(ui.about.text, l))}</p>` +
      `<h2>${t.services}</h2><ul>${svc}</ul><h2>${t.works}</h2>${dirs}` +
      `<h2>${t.clients}</h2><p>${esc(clients.map((c) => c.name).join(', '))}</p>` +
      `<h2>${t.contact}</h2><p>Telegram: <a href="${contacts.telegram}">${contacts.telegramHandle}</a> · <a href="${contacts.phoneHref}">${contacts.phone}</a> · <a href="mailto:${contacts.email}">${contacts.email}</a></p></section>`
  })
  return `<div id="seo-static">${parts.join('')}</div>`
}

/** Structured data: tells Google who the site is about and what services are offered */
export function seoJsonLd(): string {
  const person = {
    '@type': 'Person',
    '@id': `${SITE_URL}#person`,
    name: 'Doston Daminov',
    alternateName: ['Достон Даминов', 'Ace', 'Doston Ace Daminov', 'Dostonbek Daminov'],
    jobTitle: 'Freelance graphic designer & art director',
    url: SITE_URL,
    image: `${SITE_URL}og.jpg`,
    email: `mailto:${contacts.email}`,
    telephone: contacts.phone.replace(/\s/g, ''),
    address: { '@type': 'PostalAddress', addressLocality: 'Tashkent', addressCountry: 'UZ' },
    sameAs: [contacts.telegram, contacts.instagram, contacts.behance],
    knowsAbout: ['Freelance graphic design', 'Graphic design', 'Branding', 'Logo design', 'Key visual', '3D visualization', 'Motion design', 'Animation', 'Stage design', 'Event design', 'Video production', 'AI content'],
    knowsLanguage: ['uz', 'ru', 'en'],
  }
  const service = {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}#service`,
    name: 'ACE OF VISUALS — Doston Daminov',
    description: intro.en.p,
    url: SITE_URL,
    image: `${SITE_URL}og.jpg`,
    telephone: contacts.phone.replace(/\s/g, ''),
    email: contacts.email,
    founder: { '@id': `${SITE_URL}#person` },
    address: { '@type': 'PostalAddress', addressLocality: 'Tashkent', addressCountry: 'UZ' },
    areaServed: [{ '@type': 'Country', name: 'Uzbekistan' }, 'Worldwide'],
    availableLanguage: ['Uzbek', 'Russian', 'English'],
    sameAs: [contacts.telegram, contacts.instagram, contacts.behance],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Design services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title.en, alternateName: [s.title.ru, toClassic(s.title.uz)], description: s.text.en.replace(/\n/g, ', ') },
      })),
    },
  }
  const site = { '@type': 'WebSite', '@id': `${SITE_URL}#website`, url: SITE_URL, name: 'ACE OF VISUALS', inLanguage: ['ru', 'uz', 'en'], about: { '@id': `${SITE_URL}#person` } }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [person, service, site] }).replace(/</g, '\\u003c')
}

/** llms.txt: a short plain-text summary that AI assistants read when they look at the site */
export function llmsTxt(): string {
  const lines = [
    '# Doston «Ace» Daminov — ACE OF VISUALS',
    '',
    `> ${intro.en.p}`,
    '',
    `Russian: ${intro.ru.p}`,
    '',
    `Uzbek: ${intro.uz.p}`,
    '',
    '## Services',
    ...services.map((s) => `- ${s.title.en} (${s.title.ru} / ${toClassic(s.title.uz)}): ${s.text.en.replace(/\n/g, ', ')}`),
    '',
    '## Selected projects',
    ...categories.flatMap((c) => [
      `### ${c.title.en}`,
      ...c.projects
        .map((id) => projects.find((p) => p.id === id))
        .filter((p) => !!p)
        .map((p) => `- ${p.client}: ${p.title.en} (${p.tags.en})`),
    ]),
    '',
    `## Clients\n${clients.map((c) => c.name).join(', ')}`,
    '',
    '## Contact',
    `- Website: ${SITE_URL}`,
    `- Telegram: ${contacts.telegram} (${contacts.telegramHandle})`,
    `- Phone: ${contacts.phone}`,
    `- Email: ${contacts.email}`,
    `- Instagram: ${contacts.instagram}`,
    `- Behance: ${contacts.behance}`,
    '',
    'Languages: Uzbek, Russian, English. Freelancer based in Tashkent, Uzbekistan; takes remote orders from anywhere. Leads a team (3D, motion, video, event) for large projects.',
  ]
  return lines.join('\n') + '\n'
}
