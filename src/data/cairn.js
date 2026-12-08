// Cairn on the product template: the module order, the panel copy and the media. The film and the Overview line still
// come from projects.js. Panel bodies never repeat their headline; findings are { lead, text }. `lead` on a panel is the black
// opening phrase of its headline, `no` its index in the label bar.
const m = (label, file) => ({ label, src: `/media/cairn/${file}` });

export function cairn(p) {
  const med = (file) => p.blocks.find((b) => b.media?.src?.endsWith(file))?.media;
  const film = p.blocks.find((b) => b.type === 'clip');
  // Compact order, Outsider-style: one idea per row. Statements run tight (120px) so the page reads as one piece.
  const copy = {
    problem: {
      label: 'Problem', no: '01', lead: 'Most of a life now lives on a phone,',
      headline: 'Most of a life now lives on a phone, and almost none of it has a plan.',
      body: 'Only 24% of Americans have a will, and 43% of those without one say they just haven\u2019t gotten around to it. Meanwhile the digital archive keeps growing. On Facebook alone, at least 1.4 billion of today\u2019s users will die before 2100, and the dead could outnumber the living by 2070. The tools that exist sit at two extremes. Platform settings like Apple Legacy Contact are buried and all-or-nothing. Online wills are legal and heavy. Neither asks the question people actually care about: who should get what?',
      sources: 'Caring.com Wills & Estate Planning Study, 2025. Oxford Internet Institute, 2019.',
    },
    users: {
      label: 'Defining users', no: '02', lead: 'Every decision',
      headline: 'Every decision lands on someone else.',
      body: [
        'So the research followed both sides of the handoff. Jordan, 28, is the person setting it up: she avoids the topic because it feels morbid at her age. Her mother Elena, 59, is the person left behind with a locked phone.',
        'Jordan: \u201cI don\u2019t want my mom scrolling my camera roll. I want her to get the album I\u2019d have made for her.\u201d',
        'Elena: \u201cI just wanted her photos. I didn\u2019t know I\u2019d need a lawyer for that.\u201d',
      ],
    },
    research: {
      label: 'Research', no: '03', lead: 'Three sessions, eight feature cards.',
      headline: 'Three sessions, eight feature cards. Sharing ranked highest. Anything tied to death landed neutral.',
      body: [
        { lead: 'Sharing is the hook. Death is the friction.', text: 'Participants leaned toward features about passing things on and stayed neutral on anything framed around dying. Cairn leads with sharing and preview, and the after-life layer sits quietly underneath.' },
        { lead: 'The safety net needs explaining.', text: 'Keyholders and the check-in period were unclear, and some participants worried a broken phone could trigger a release. Plain language, an example in onboarding and a clear \u201cI\u2019m still here\u201d fixed it.' },
        { lead: 'Trust has to be visible.', text: '\u201cPeople will be scared that you\u2019re gonna sell their data.\u201d A privacy promise now comes first, and recipients pass a second verification step.' },
        { lead: 'The metaphor carries meaning.', text: 'Participants responded to the cairn, the hike and the sea glass colours, so the archive became the stones themselves: a timeline you scroll through.' },
      ],
    },
    hmw: 'How might we help people decide who gets which parts of their digital life, without asking them to plan for their own death?',
    features: {
      label: 'Four features', no: '04', lead: 'One question a week,',
      headline: 'One question a week, and three safeguards that make it easy to answer.',
      body: [
        { lead: 'One question a week.', text: 'Home shows your cairn and a single question you can skip. \u201c312 photos from Lisbon\u201d: give them to someone, keep them private, or delete them after you\u2019re gone. Choose a person, set when it opens, add a note. Each decision becomes a stone on the pile.' },
        { lead: 'See it from their side.', text: 'Before anything is final, you can preview exactly what each person will receive: your note first, then each item, one at a time.' },
        { lead: 'Nothing opens early.', text: 'Release follows three plain steps. You go quiet past your check-in period. Cairn checks on you first, and any reply resets it. Then both keyholders confirm within 14 days. A broken phone is never mistaken for a goodbye.' },
        { lead: 'Receiving.', text: 'Recipients need no account and no passwords. A text, a code and a question only they would know, then a letter before anything else. One item at a time, nothing expires, and everything saves to their phone in an album named for the sender, like \u201cFrom Jordan.\u201d' },
      ],
    },
    brand: {
      label: 'Brand', no: '05', lead: 'Deep greens,',
      headline: 'Deep greens, sea glass as the only bright moment, and a light, quiet typeface.',
      body: 'Legacy features live inside big-tech brands, and estate planning brands read legal or dated. The calm, deep end of the spectrum was empty. Cairn takes it: Forest Night as the ink, greens from Cairn Jade to Frost, and sea glass as the only bright accent. Type is PP Neue Montreal, set mostly in Book. Imagery uses rendered sea glass instead of staged family photos. Objects, not faces.',
    },
  };

  const list = [
    { type: 'player', video: film.video, title: film.title, autoplay: true, controls: true },

    // 01 Problem: the photo and the panel sit right under the film
    { type: 'group', id: 'problem', items: [
      { w: 66, media: m('Cairn, product in context', 'cairn_photo_1.jpg'), ar: '27/26' },
      { w: 33, panel: copy.problem } ] },
    { type: 'media', media: m('The film, from the pile to the plan', 'cairn_plan_loop.mp4'), ar: '16/9' }, // muted loop, no controls

    // 02 Research: the graph large on the left; the photo carousel and the Defining users panel share the right column
    { type: 'group', id: 'research', items: [
      { w: 66, media: m('Research graph', 'cairn_graph_1.svg'), ar: '1/1' },
      { w: 33, col: [
        { carousel: [m('Cairn, photo 2', 'cairn_photo_2.jpg'), m('Cairn, photo 3', 'cairn_photo_3.jpg'), m('Cairn, photo 4', 'cairn_photo_4.jpg')], ar: '4/5' },
        { panel: copy.users } ] } ] },
    { type: 'media', media: m('Service journey in eight stages, from trigger to receive', 'cairn_graph_2.svg'), ar: '2/1' },
    { type: 'group', items: [
      { w: 66, media: m('Feature ranking: three participants, eight cards, Love to Hate', 'cairn_graph_3.png'), ar: '2040/1119' },
      { w: 33, panel: copy.research } ] },

    // 03 Product
    { type: 'statement', id: 'product', tight: true, text: copy.hmw, button: 'Open', modal: copy.features },
    { type: 'group', items: [
      { w: 50, media: m('312 photos from Lisbon: give, hold or release, and the stone lands', 'cairn_week_loop.mp4'), ar: '16/10' },
      { w: 50, media: med('cairn_flow_people.jpg'), ar: '16/10' },
      { w: 50, media: m('Release rules: you go quiet, Cairn checks on you, Sam and Marcus confirm', 'cairn_release_loop.mp4'), ar: '16/10' },
      { w: 50, media: m('Receiving: a letter before anything else', 'cairn_heir_loop.mp4'), ar: '16/10' } ] },
    { type: 'media', media: m('Cairn, construction', 'cairn_construction.mp4'), ar: '16/9' }, // muted loop, no controls
    // the screen deck small and square on the left, a tall portrait on the right
    { type: 'group', items: [
      { w: 50, deck: '1/1' },   // all 22 screens, live: drag, swipe, click, arrows, autoplay
      { w: 50, media: m('Botanical sea glass with the Cairn mark', 'cairn_photo_5.jpg'), ar: '2930/4096' } ] },
    { type: 'media', media: m('Cairn, in the field', 'cairn_photo_6.jpg'), ar: '7676/4670' },

    // 04 Brand
    { type: 'group', id: 'brand', items: [
      { w: 66, media: m('Cairn billboard, settle your digital life, one question a week', 'cairn_brand_billboard.jpg'), ar: '7676/4670' },
      { w: 33, media: m('Settle your digital life, one question a week', 'cairn_brand_poster.jpg'), ar: '5127/6330' } ] },
    { type: 'group', items: [
      { w: 33, carousel: [m('Cairn app icon', 'cairn_brand_icon.jpg'), m('Your cairn, 39 stones', 'cairn_brand_phone.jpg'), m('Three sea glass stones', 'cairn_brand_stones.jpg')], ar: '5127/6330' },
      { w: 33, media: m('Cairn palette', 'cairn_brand_palette.jpg'), ar: '5127/6330' },
      { w: 33, panel: copy.brand } ] },
    { type: 'media', media: m('Cairn in the meadow', 'cairn_brand_grass.jpg'), ar: '16/9' },
  ];

  const takeaways = [
    { lead: 'Tone was the hardest design problem.', body: 'People leaned in when Cairn was about sharing and pulled away when it was about dying, so the product leads with sharing and keeps the safety net underneath.' },
    { lead: 'Plain words built more trust than any security badge.', body: '\u201cCheck-in period\u201d instead of \u201csilence threshold.\u201d \u201cNothing opens until Sam and Marcus confirm.\u201d' },
    { lead: 'Next: test with people in their 40s, and with heirs and keyholders.', body: 'Not only the people setting it up.' },
  ];
  const sections = [
    { id: 'problem', label: 'Problem' }, { id: 'research', label: 'Research' }, { id: 'product', label: 'Product' },
    { id: 'brand', label: 'Brand' }, { id: 'takeaways', label: 'Takeaways' },
  ];
  return { list, takeaways, sections };
}
