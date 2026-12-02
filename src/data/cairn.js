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

  // Compact order, Outsider-style: one idea per row, graphics built in the page (src/components/v2/cairn), and reserved
  // slots for designed and campaign photography. Statements run tight (120px) so the page reads as one piece.
  const insights = [
    'Sharing is the hook. Death is the friction. The sharing features ranked highest; everything tied to death landed neutral. So Cairn leads with sharing and preview, and the after-life layer sits quietly underneath.',
    'The safety net isn’t self-explanatory. Keyholders and the check-in period needed explaining, and a broken phone looked like it could trigger a release. So: plain language, an example in onboarding, and a clear “I’m still here.”',
    'Trust has to be visible. “People will be scared that you’re gonna sell their data.” So: a privacy promise up front and a second verification step for heirs.',
    'The stones carry meaning. Participants loved the cairn, the hike and the sea glass colours. So the archive is the stones themselves, a timeline you scroll through.',
  ];
  const list = [
    { type: 'player', video: film.video, title: film.title, autoplay: true, controls: true },

    // 01 Problem: the photo and the panel sit right under the film
    { type: 'group', id: 'problem', items: [
      { w: 66, media: m('Cairn, product in context', 'cairn_photo_1.jpg'), ar: '27/26' },
      { w: 33, panel: { label: sec('01').title, headline: 'Most of a life now lives on a phone, and almost none of it has a plan.', body: body('01') } } ] },
    { type: 'media', media: m('The film, from the pile to the plan', 'cairn_plan_loop.mp4'), ar: '16/9' }, // muted loop, no controls

    // 02 Research: the graph large on the left; the photo carousel and the Defining users panel share the right column
    { type: 'group', id: 'research', items: [
      { w: 66, media: m('Research graph', 'cairn_graph_1.svg'), ar: '1/1' },
      { w: 33, col: [
        { carousel: [m('Cairn, photo 2', 'cairn_photo_2.jpg'), m('Cairn, photo 3', 'cairn_photo_3.jpg'), m('Cairn, photo 4', 'cairn_photo_4.jpg')], ar: '4/5' },
        { panel: { label: 'Defining users', headline: 'Every decision Jordan makes lands on someone else.', body: body('02') } } ] } ] },
    { type: 'media', media: m('Service journey in eight stages, from trigger to receive', 'cairn_graph_2.svg'), ar: '2/1' },
    { type: 'group', items: [
      { w: 66, media: m('Feature ranking: three participants, eight cards, Love to Hate', 'cairn_graph_3.svg'), ar: '2040/1119' },
      { w: 33, panel: { label: 'Research', headline: 'Three sessions, eight cards. Giving ranked highest. Everything tied to death landed neutral.', body: insights } } ] },

    // 03 Product
    { type: 'statement', id: 'product', tight: true, text: hmw },
    { type: 'group', items: [
      { w: 50, media: med('cairn_stone_drop_16x10.mp4'), ar: '16/10', title: 'One question a week.', line: '312 photos from Lisbon. Give, keep private or delete after. Each answer becomes a stone.' },
      { w: 50, media: med('cairn_flow_people.jpg'), ar: '16/10', title: 'See it from their side.', line: 'Preview exactly what Elena will receive, Jordan’s note first.' },
      { w: 50, media: med('cairn_release_16x10.mp4'), ar: '16/10', title: 'Nothing opens early.', line: 'A check-in period, then both keyholders confirm within 14 days.' },
      { w: 50, media: med('cairn_heir_16x10.mp4'), ar: '16/10', title: 'No account to receive.', line: 'A text, a code and a question only Elena would know.' } ] },
    { type: 'carousel', ar: '16/9', items: [med('cairn_flow_onboarding.jpg'), med('cairn_flow_weekly.jpg'), med('cairn_flow_release.jpg'), med('cairn_flow_heir.jpg'), med('cairn_archive.jpg')] },
    { type: 'slot', ar: '21/9', title: 'Designed photo · product in context',
      brief: 'Phone face-up on linen showing the weekly question, a few sea glass stones beside it. Overcast daylight, Frost tones, no hands, no faces.' },

    // 04 Brand
    { type: 'statement', id: 'brand', tight: true, text: 'Objects, not faces.',
      modal: { label: sec('10').title, headline: 'The muted, deep corner was empty.', body: body('10') } },
    { type: 'media', media: med('cairn_logo_16x10.mp4'), ar: '16/10' },
    { type: 'group', items: [
      { w: 66, gfx: 'brand' },
      { w: 33, panel: { label: sec('10').title, headline: 'Forest Night to Frost, sea glass as the only bright moment, PP Neue Montreal set light.', body: body('10') } } ] },
    { type: 'group', items: [
      { w: 33, slot: { ar: '4/5', title: 'Campaign 01 · poster', brief: '“One question a week.” in PP Neue Montreal Light on the Forest Night ramp, one sea glass stone low in frame.' } },
      { w: 33, slot: { ar: '4/5', title: 'Campaign 02 · still life', brief: 'A small cairn of sea glass stones on a stone ledge, soft top light, Frost background.' } },
      { w: 33, slot: { ar: '4/5', title: 'Campaign 03 · out of home', brief: 'Subway poster in situ: “Most of your life lives on your phone.” Shot straight on, people out of focus or absent.' } } ] },
    { type: 'group', items: [
      { w: 33, panel: { label: sec('11').title, headline: '38 numbered microinteractions on four motion tokens.', body: body('11') } },
      { w: 66, gfx: 'motion' } ] },
    { type: 'group', items: [
      { w: 66, gfx: 'pricing' },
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
