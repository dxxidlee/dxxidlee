// The one vocabulary for tags: card tags, the case study strip and the Scope row all draw from this list.
export const DISCIPLINES = [
  'Visual Identity',
  'Product Design',
  'Digital Design',
  'Motion Design',
  'Type Design',
  'Title Design',
  'Editorial Design',
  'Art Direction',
  'Creative Direction',
];

// Build-time check: a tag outside the list fails the build with the project named.
export function checkDisciplines(projects) {
  for (const p of projects) for (const d of p.disciplines || [])
    if (!DISCIPLINES.includes(d)) throw new Error(`${p.slug}: "${d}" is not in DISCIPLINES (src/data/taxonomy.js)`);
}
