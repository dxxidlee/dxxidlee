// Cairn on the product template: the module order from the v2 spec, built from the project's own copy and media
// in projects.js, so the writing lives in one place. Headlines are sentences lifted from the sections.
const m = (label, file) => ({ label, src: `/media/cairn/${file}` });

export function cairn(p) {
  const sec = (no) => p.blocks.find((b) => b.type === 'section' && b.no === no);
  const body = (no) => sec(no).body;
  const med = (file) => p.blocks.find((b) => b.media?.src?.endsWith(file))?.media;
  const film = p.blocks.find((b) => b.type === 'clip');
  const [jordan, elena] = [...body('02').matchAll(/“([^”]+)”/g)].map((x) => x[1]);
  const hmw = body('03').split('? ')[0] + '?';

  const list = [
    { type: 'player', video: film.video, title: film.title, autoplay: true, controls: true },

    { type: 'statement', id: 'problem', text: 'Sharing is the hook. Death is the friction.',
      modal: { label: sec('01').title, headline: 'Neither asks the real question: who should get what?', body: body('01') } },
    { type: 'group', items: [
      { w: 33, panel: { label: sec('01').title, headline: 'Jordan is 28. She has 60,000 photos in iCloud, twelve years of Instagram, two email accounts and a Notes app full of drafts.' } },
      { w: 66, media: med('cairn_competitors.jpg'), ar: '16/9', note: med('cairn_competitors.jpg').label } ] },
    { type: 'group', id: 'research', items: [
      { w: 50, panel: { label: 'Jordan, 28', headline: `“${jordan}”`, body: body('02') } },
      { w: 50, panel: { label: 'Elena, 59', headline: `“${elena}”`, body: body('02') } } ] },
    { type: 'carousel', ar: '16/9', items: [med('cairn_personas.jpg'), m('Personas: needs', 'cairn_personas_needs.jpg'), med('cairn_empathy.jpg'), med('cairn_journey.jpg'), m('Research participants', 'cairn_participants.jpg')] },

    { type: 'statement', text: hmw },
    { type: 'group', items: [
      { w: 33, panel: { label: sec('03').title, headline: 'The answer was to make it small. One question a week, a few minutes each, about one thing Cairn found in your archive.', body: body('03') } },
      { w: 66, media: med('cairn_value_effort.jpg'), ar: '16/9' } ] },
    { type: 'group', items: [
      { w: 50, media: med('cairn_ia.jpg'), ar: '16/9' },
      { w: 50, media: m('User flow', 'cairn_user_flow.jpg'), ar: '16/9' } ] },
    { type: 'group', items: [
      { w: 33, panel: { label: 'Research', headline: 'Giving something to someone and seeing it from their side ranked highest.', body: body('04') } },
      { w: 66, carousel: [med('cairn_ranking.jpg'), med('cairn_insights.jpg'), med('cairn_changes.jpg')], ar: '16/9', note: 'Three moderated sessions and an eight-card feature ranking.' } ] },

    { type: 'statement', id: 'product', text: `${sec('06').title}.` },
    { type: 'group', items: [
      { w: 66, media: med('cairn_flow_onboarding.jpg'), ar: '16/10' },
      { w: 33, panel: { label: sec('05').title, headline: 'Under three minutes, no full inventory.', body: body('05') } } ] },
    { type: 'group', items: [
      { w: 33, panel: { label: sec('06').title, headline: '312 photos from Lisbon: give them to someone, keep them private, or delete them after you’re gone.', body: body('06') } },
      { w: 66, carousel: [med('cairn_flow_weekly.jpg'), med('cairn_stone_drop_16x10.mp4')], ar: '16/10' } ] },
    { type: 'group', items: [
      { w: 50, media: med('cairn_flow_people.jpg'), ar: '16/10' },
      { w: 50, panel: { label: sec('07').title, headline: 'Every person sees exactly what they will receive, before anything is final.', body: body('07') } } ] },
    { type: 'group', items: [
      { w: 33, panel: { label: sec('08').title, headline: 'A broken phone never looks like a goodbye.', body: body('08') } },
      { w: 66, carousel: [med('cairn_flow_release.jpg'), med('cairn_release_16x10.mp4')], ar: '16/10' } ] },
    { type: 'group', items: [
      { w: 66, carousel: [med('cairn_heir_16x10.mp4'), med('cairn_flow_heir.jpg')], ar: '16/10' },
      { w: 33, panel: { label: sec('09').title, headline: 'Elena needs no account and no passwords.', body: body('09') } } ] },
    { type: 'media', media: med('cairn_archive.jpg'), ar: '16/9', pad: 'medium' },

    { type: 'statement', id: 'brand', text: 'Objects, not faces.',
      modal: { label: sec('10').title, headline: 'The muted, deep corner was empty.', body: body('10') } },
    { type: 'media', media: med('cairn_logo_16x10.mp4'), ar: '16/10' },
    { type: 'group', items: [
      { w: 66, media: med('cairn_stylescape.jpg'), ar: '16/9' },
      { w: 33, panel: { label: sec('10').title, headline: 'Forest Night ink, Understory to Frost greens with sea glass as the only bright moment, PP Neue Montreal set light, and rendered sea glass instead of staged family photos.' } } ] },
    { type: 'group', items: [
      { w: 50, media: med('cairn_positioning.jpg'), ar: '16/9' },
      { w: 50, media: med('cairn_principles.jpg'), ar: '16/9' } ] },
    { type: 'group', items: [
      { w: 33, panel: { label: sec('11').title, headline: '38 numbered microinteractions on four motion tokens.', body: body('11') } },
      { w: 66, media: p.hero, ar: '16/10' } ] },
    { type: 'group', items: [
      { w: 66, media: med('cairn_business_plan.jpg'), ar: '16/9' },
      { w: 33, panel: { label: sec('12').title, headline: 'Free for three recipients. Heirs and keyholders never pay.', body: body('12') } } ] },
  ];

  const takeaways = [
    { lead: 'The hardest design problem was tone.', body: 'People leaned in when Cairn was about giving and leaned away when it was about dying, so the product leads with sharing and lets the safety net sit quietly underneath.' },
    { lead: 'Plain words did more for trust than any security badge.', body: '“Check-in period” instead of “silence threshold,” and “Nothing opens until Sam and Marcus confirm.”' },
    { lead: 'Next: test with people in their 40s and with heirs and keyholders.', body: 'Not only the people setting it up.' },
  ];
  const sections = [
    { id: 'problem', label: 'Problem' }, { id: 'research', label: 'Research' }, { id: 'product', label: 'Product' },
    { id: 'brand', label: 'Brand' }, { id: 'takeaways', label: 'Takeaways' },
  ];
  return { list, takeaways, sections };
}
