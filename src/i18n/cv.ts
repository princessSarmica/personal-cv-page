// Turns the HTML lists in ui.ts into structured CV content for the
// home page. The words stay in ui.ts only, so that is the one file to
// edit when the CV changes.

import { useTranslations, type UIKey } from './utils';

const icon = {
  education: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.200v5c3.500 3 8.500 3 12 0v-5M22 9v6"/>',
  projects: '<rect x="2.500" y="4" width="19" height="16" rx="2"/><path d="M2.500 9h19M6 6.500h.01M9 6.500h.01M7 13h6M7 16.500h9"/>',
  achievements: '<path d="M7 3h10v7a5 5 0 0 1-10 0zM12 15v4M8 21h8M7 5H3v2a4 4 0 0 0 4 4M17 5h4v2a4 4 0 0 1-4 4"/>',
  code: '<path d="M7.500 7l-5 5 5 5M16.500 7l5 5-5 5M13.500 4.500l-3 15"/>',
  art: '<path d="M4 20l1.200-5L16.500 3.700a2 2 0 0 1 2.900 0l.9.9a2 2 0 0 1 0 2.900L9 18.800zM14 6.200l3.800 3.800"/>',
  hobbies: '<path d="M7 7h10a5 5 0 0 1 4.900 4.200l.8 4.600a2.600 2.600 0 0 1-4.500 2.200L16 15.500H8L5.800 18a2.600 2.600 0 0 1-4.500-2.200l.8-4.600A5 5 0 0 1 7 7zM8 9.500v3M6.500 11h3M15.500 10h.01M17.500 12h.01"/>',
};

export function getCv(lang: string | undefined) {
  const t = useTranslations(lang);

  // Top-level bullet items of one of the ui.ts lists, as HTML.
  const items = (key: UIKey) =>
    t(key)
      .replace(/^<ul>|<\/ul>$/g, '')
      .split(/(?<=<\/li>)(?=<li>)/)
      .map((li) => li.replace(/^<li>|<\/li>$/g, ''));

  // "Databases: PostgreSQL, MySQL" -> a heading and its values.
  const skillGroups = (key: UIKey) =>
    items(key).map((item) => {
      const cut = item.indexOf(': ');
      return { name: item.slice(0, Math.max(cut, 0)), values: item.slice(cut < 0 ? 0 : cut + 2).split(', ') };
    });

  // Schools carry their years in brackets at the end: "Name (2016-2020)".
  // A line without years is the faculty that the lines after it belong
  // to. Oldest first, as in ui.ts.
  const timeline: { name: string; years: string; at: string }[] = [];
  let at = '';
  for (const [, line] of t('education.text').matchAll(/<li>([^<]+)/g)) {
    const match = line.match(/^(.*?)\s*\((\d{4})-(\d{4})\)\s*$/);
    if (match) timeline.push({ name: match[1], years: `${match[2]}–${match[3]}`, at });
    else at = line;
  }

  const bonus = items('bonus.text');
  const linked = (item: string) => item.includes('<a');

  return {
    timeline,
    projects: [...bonus.filter(linked), ...bonus.filter((item) => !linked(item))],
    achievements: items('achievement.text'),
    skills: { code: skillGroups('computer.text'), art: skillGroups('art.text') },
    hobbies: items('hobby.text'),
    // The order on the page and, clockwise from the top, on the round map.
    parts: [
      { id: 'education', label: t('map.education'), icon: icon.education, places: 'Radenci · Ljutomer · Maribor' },
      { id: 'code', label: t('map.code'), icon: icon.code, places: 'TypeScript · Python · C++' },
      { id: 'art', label: t('map.art'), icon: icon.art, places: 'Krita · Figma · Affinity' },
      { id: 'achievements', label: t('map.achievements'), icon: icon.achievements, places: 'IEEE · Supercell · Ptuj' },
      { id: 'projects', label: t('map.projects'), icon: icon.projects, places: 'GreenTouch · Vžig' },
      { id: 'hobbies', label: t('map.hobbies'), icon: icon.hobbies, places: 'FERI Notes' },
    ],
  };
}
