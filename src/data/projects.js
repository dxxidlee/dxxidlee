// ONE file drives the homepage and every project page.
//
// status: 'live'  -> shown. Anything else is hidden. year: shown on the right of the card's title bar. excerpt: the one line under it, 8 words or so.
// [Bracketed text] is a placeholder and is stripped (with the space before it) from every build.
// A project is in the grid only when it has a real `still` and `cover`; media without a file never renders.
// Card and case-study fields: still (0.88 card image), disciplines (tags, from src/data/taxonomy.js, same order everywhere),
// details { timeline, deliverables, client?, team } (the Details table; Scope is the disciplines), head (headline sentence after
// the name, when it should not be the line), contextType (Client | Studio | School), context, type (product | brand).
//
// Media: { src: '/media/<slug>/file.mp4', label: 'what goes here' }
//   no src  -> renders a labeled placeholder of the right ratio
//   .mp4    -> muted autoplay loop (plays only while on screen)
//   other   -> image
//   page    -> false for a project with no case study: its tile and Expanded module link nowhere
//   cover2  -> optional second cover video; clicking the cover switches between the two
//   hero    -> optional sharper copy of the cover for the full-width case study top (2560 wide);
//              the small cover keeps the homepage light
//
// Block types for project pages:
//   { type: 'full',  ratio: 'l' (16:10) | 'w' (16:9) | 'p' (4:5), media }
//   { type: 'pair',  a: media (16:10), b: media (4:5) }   (flip: true puts the 4:5 on the left;
//                                                                   mobileFirst: 'b' shows the 4:5 first on phones)
//   { type: 'tester', text: 'protocol' }   (live PROTOCOL type, one line)
//   { type: 'clip',  title, body, media, side?, video? }  (16:9 video + side: a 4:5 image or loop next to it;
//                    sides alternate;
//                    video: { src, small?, large?, xl? } the full film at 1080, 720, 1440 and 2160, played there with our own controls, media as the cover;
//                    small: a lighter file for phones; strip: 12 frames in a row, the seek bar)
//   { type: 'embed', url }  (YouTube or Vimeo iframe, for full-length video)
//   { type: 'text',  body: '...' }

import { checkDisciplines } from './taxonomy.js';

const m = (label, src) => ({ label, src });

export const projects = [
  {
    slug: 'i-dentity',
    excerpt: 'An archive of identity sold as data',
    year: '2026',
    status: 'live',
    still: m('I+DENTITY, a synthetic persona record', '/media/i-dentity/cover_still.jpg'),
    disciplines: ['Visual Identity', 'Editorial Design', 'Digital Design'], contextType: 'School', context: 'Parsons School of Design', type: 'brand',
    title: 'I+DENTITY',
    line: 'A 260-page archive, website, and campaign that treat identity as tradeable data.',
    details: { timeline: '[Months] 2026', deliverables: 'Book, Website, Campaign', team: 'Independent' },
    live: 'https://alter-net-idsq.vercel.app/',
    cover: m('AlterNet site film', '/media/i-dentity/AlterNet_site_film_16x10.mp4'),
    hero: m('AlterNet site film', '/media/i-dentity/AlterNet_site_film_16x10_hero.mp4'),
    portrait: m('4:5, book cover or spread'),
    intro: 'Framed as a forensic archive of breaches, synthetic personas, and data markets, I+DENTITY shows how identity systems reduce people to exploitable records, and the gap between lived experience and the data that stands in for it. [One more sentence: what you set out to make, or the key constraint.]',
    blocks: [
      { type: 'full', ratio: 'w', media: m('System overview 16:9: book, site, and campaign in one frame') },
      { type: 'pair', a: m('AlterNet feature loop', '/media/i-dentity/AlterNet_feature_loop_16x10.mp4'), b: m('AlterNet on desktop', '/media/i-dentity/AlterNet_mockup_desktop_4x5.mp4') },
      { type: 'full', ratio: 'l', media: m('I+DENTITY logo construction', '/media/i-dentity/IDENTITY_logo_construction_16x10_4K.mp4') },
      { type: 'pair', a: m('Campaign 16:10'), b: m('AlterNet on mobile', '/media/i-dentity/AlterNet_mockup_mobile_4x5.mp4') },
    ],
  },
  {
    slug: 'greenwash',
    excerpt: 'Collapse sold as progress in near-future New York',
    year: '2025',
    status: 'live',
    still: m('Greenwash film still', '/media/greenwash/cover_still.jpg'),
    disciplines: ['Visual Identity', 'Digital Design', 'Motion Design'], contextType: 'School', context: 'Parsons School of Design', type: 'brand',
    title: 'Greenwash',
    line: 'A publication, responsive site, and animated poster set in a New York where collapse is sold as progress.',
    details: { timeline: '[Months] 2025', deliverables: 'Publication, Website, Animated posters', team: 'Independent' },
    live: 'https://gw-37.vercel.app/',
    cover: m('Greenwash film', '/media/greenwash/Greenwash_film_16x10.mp4'),
    hero: m('Greenwash film', '/media/greenwash/Greenwash_film_16x10_hero.mp4'),
    portrait: m('4:5, animated poster'),
    intro: 'A speculative near-future New York where environmental collapse is masked as progress through state-led green interventions. Greenwash shows how design and policy can make control look good and hide ecological loss. [One more sentence.]',
    blocks: [
      { type: 'full', ratio: 'l', media: m('Desktop + mobile synced recording 16:10') },
      { type: 'pair', a: m('Publication spreads 16:10'), b: m('Animated poster loop 4:5') },
    ],
  },
  {
    // No case study (client work is under NDA): the tile links nowhere; clicking it switches between the logo film and a cut of the team's work.
    slug: 'mccann',
    excerpt: 'Campaigns and motion for McCANN’s design team',
    year: '2026',
    status: 'live',
    still: m('McCANN New York', '/media/mccann/cover_still.png'), // the wordmark, rendered from the SVG onto a black 0.88 canvas at 1320 x 1500
    disciplines: ['Motion Design', 'Visual Identity', 'Art Direction'], contextType: 'Studio', context: 'McCann New York', type: 'brand',
    page: false,
    title: 'McCANN New York',
    line: 'Campaigns, motion, and internal tools for Design at McCANN New York.',
    details: { timeline: 'June 2026 – present', deliverables: 'Campaigns, Motion, Internal tools', client: 'McCann New York', team: 'McCANN New York design team' },
    cover: m('McCANN Truth Well Told', '/media/mccann/McCANN_TruthWellTold_16x10_1920x1200-hq.mp4'),
    cover2: m('McCANN New York design team work', '/media/mccann/McCANN_design_team_16x10.mp4'),
    intro: 'Design Intern from June to August 2026, Freelance Designer since, on client design and motion with the McCANN New York design team. Client work is under NDA; this is a selection, and more is available on request.',
  },
  {
    slug: 'titles-gfx',
    excerpt: 'Opening titles and type for film and music video',
    year: '2026',
    status: 'live',
    still: m('Yin and Yang title card', '/media/title_gfx/cover_still.jpg'),
    disciplines: ['Title Design', 'Motion Design', 'Type Design'], contextType: 'Client', context: 'Khalid, MegaETH, Thomas Maggart', type: 'brand',
    title: 'Title Sequences',
    line: 'Title cards, credits, and graphics for music videos for Khalid, MegaETH[, and Can\u2019t FW Us artist].',
    details: { timeline: '2025 – 2026', deliverables: 'Title cards, Credits, Lyric video, GFX', client: 'Khalid, MegaETH, Thomas Maggart', team: 'Independent' },
    live: null,
    cover: m('Title Sequences motion reel', '/media/title_gfx/motion-reel-hero-v3-hq.mp4'),
    coverRatio: 'w',
    portrait: m('4:5, credit frame'),
    intro: 'Title and graphics work for music videos, from single title cards to full credit sequences.',
    blocks: [
      { type: 'clip', title: 'Yin and Yang', body: 'Lyric video and billboard.',
        media: m('Yin and Yang lyric', '/media/title_gfx/01-yin-and-yang-lyric.mp4'),
        video: { src: '/media/title_gfx/01-yin-and-yang-1080.mp4', small: '/media/title_gfx/01-yin-and-yang-720.mp4', strip: '/media/title_gfx/01-yin-and-yang-strip.jpg' },
        side: m('Yin and Yang mobile', '/media/title_gfx/01-yin-and-yang-mobile.mp4') },
      { type: 'clip', title: 'Can\u2019t FW Us', body: '[Artist.] Music video. Shooting, editing, title card, and GFX.',
        media: m('Can\u2019t FW Us', '/media/title_gfx/03-jireh-cant-fw-us.mp4'),
        video: { src: '/media/title_gfx/03-cant-fw-us-1080.mp4', small: '/media/title_gfx/03-cant-fw-us-720.mp4', strip: '/media/title_gfx/03-cant-fw-us-strip.jpg' },
        side: m('Can\u2019t FW Us title card', '/media/title_gfx/03-cant-fw-us-poster.jpg') },
      { type: 'clip', title: 'Real Estate', body: 'Visualizer for Thomas Maggart.',
        media: m('Real Estate visualizer', '/media/title_gfx/04-real-estate.mp4'),
        video: { src: '/media/title_gfx/04-real-estate-1080.mp4', small: '/media/title_gfx/04-real-estate-720.mp4', strip: '/media/title_gfx/04-real-estate-strip.jpg' },
        side: m('Real Estate title card', '/media/title_gfx/04-real-estate-poster.jpg') },
      { type: 'clip', title: 'Fugue State', body: 'MegaETH. Music video by Oliver Shore and Kevin Puttkamer. GFX.',
        media: m('Fugue State GFX', '/media/title_gfx/05-fugue-state-gfx.mp4'),
        video: { src: '/media/title_gfx/05-fugue-state-1080.mp4', small: '/media/title_gfx/05-fugue-state-720.mp4', strip: '/media/title_gfx/05-fugue-state-strip.jpg' },
        side: m('Fugue State title card', '/media/title_gfx/05-fugue-state-poster.jpg') },
      { type: 'clip', title: 'Something Special', body: 'Khalid and Ahn Hyo-seop. Official music video. Title card and credits. [Director: name.]',
        media: m('Something Special type', '/media/title_gfx/06-something-special-type.mp4'),
        video: { src: '/media/title_gfx/06-something-special-1080.mp4', small: '/media/title_gfx/06-something-special-720.mp4', strip: '/media/title_gfx/06-something-special-strip.jpg' },
        side: m('Something Special title card', '/media/title_gfx/06-something-special-poster.jpg') },
    ],
  },
  {
    slug: 'protocol',
    excerpt: 'A display typeface built for a dystopian future',
    year: '2025',
    status: 'live',
    still: m('PROTOCOL / XR glyph', '/media/protocol/cover_still.jpg'),
    disciplines: ['Type Design'], contextType: 'School', context: 'Parsons School of Design', type: 'brand',
    title: 'PROTOCOL / XR',
    line: 'A display typeface written as a rulebook: 26 rules, A to Z.',
    details: { timeline: '[Months and year]', deliverables: 'Display typeface, Specimen', team: 'Independent' },
    live: null,
    cover: m('PROTOCOL / XR reel', '/media/protocol/protocol-reel-16x9.mp4'),
    portrait: m('PROTOCOL / XR mockup', '/media/protocol/protocol_mockup.jpg'),
    intro: 'PROTOCOL grew out of XR, a circular-unit Didone built in Glyphs at Parsons School of Design. Each letter carries one rule of a dystopian bureaucratic rulebook, published as a type specimen.',
    blocks: [
      { type: 'pair', flip: true, a: m('PROTOCOL / XR full character set', '/media/protocol/glyphs.mp4'), b: m('PROTOCOL / XR mockup', '/media/protocol/protocol_mockup.jpg') },
      { type: 'pair', mobileFirst: 'b', a: m('PROTOCOL / XR example', '/media/protocol/protocol_example.svg'), b: m('PROTOCOL / XR specimen booklet scan', '/media/protocol/protocol-scan-black-new.jpg') },
      { type: 'tester', text: 'protocol' },
    ],
  },
  {
    slug: 'naked',
    excerpt: 'Your typing pauses become letter spacing',
    year: '2025',
    status: 'live',
    disciplines: ['Digital Design'], // proposed, not confirmed
    title: 'Naked',
    line: 'A typing questionnaire that turns your pauses into letter spacing.',
    details: { timeline: '[Months and year]', deliverables: 'Website', team: 'Independent' },
    live: null,
    cover: m('16:10 loop: typing, spacing stretches'),
    portrait: m('4:5, face-mesh frame'),
    intro: 'Naked records the time between keystrokes and renders each pause as space between letters, so hesitation becomes visible. [One sentence on face tracking and depth.]',
    blocks: [
      { type: 'full', ratio: 'l', media: m('Interaction loop 16:10') },
      { type: 'pair', a: m('PRD excerpt 16:10'), b: m('Face-mesh detail 4:5') },
    ],
  },
  {
    slug: 'tnnt-alive',
    excerpt: 'Ten rules from a manifesto, brought to life',
    year: '2024',
    status: 'live',
    disciplines: ['Editorial Design'], // proposed, not confirmed
    title: 'TNNT Alive',
    line: '[One line: what TNNT Alive is and what it does.]',
    details: { timeline: '[Months and year]', deliverables: '[Deliverables]', team: 'Independent' },
    live: null,
    cover: m('16:10 loop'),
    portrait: m('4:5'),
    intro: '[Context: how TNNT Alive grows out of The New New Testament, a 152-page manifesto of ten rules built from found text and images.]',
    blocks: [
      { type: 'full', ratio: 'w', media: m('Overview 16:9') },
      { type: 'pair', a: m('Detail 16:10'), b: m('Detail 4:5') },
    ],
  },
  {
    slug: 'cairn',
    excerpt: 'Deciding who inherits your digital life, one question a week',
    year: '2026',
    status: 'live',
    still: m('Cairn, your cairn on the phone', '/media/cairn/cover_still.jpg'), // placeholder card for now
    disciplines: ['Product Design', 'Visual Identity', 'Motion Design'], contextType: 'School', context: 'Parsons, CD Studio: Digital Product', type: 'product',
    gradient: 'cairn', // statements take the brand ramp from tokens.css
    title: 'Cairn',
    line: 'A succession app that helps people decide who inherits their digital life, one question a week.',
    head: 'is a succession app that helps people decide who inherits their digital life, one question a week.', // the sentence after the name in the case study headline
    details: { timeline: 'September – December 2026', deliverables: 'iOS app, Brand system, Launch film', team: 'Independent' },
    live: null,
    cover: m('Cairn film, product cut', '/media/cairn/cairn_cover_16x10.mp4'),
    hero: m('Cairn film, product cut', '/media/cairn/cairn_cover_16x10_hero.mp4'),
    portrait: m('Cairn, assign screen with sea glass stones', '/media/cairn/cairn_portrait.jpg'),
    intro: 'Cairn asks one small question a week about something in your archive, like 312 photos from Lisbon, and you decide who it goes to. Each answer becomes a stone. Nothing opens until the people you trust confirm. Built for CD Studio: Digital Product at Parsons, from research to a high-fidelity prototype.',
    blocks: [
      { type: 'clip', title: 'Cairn, the film', body: 'Sixty seconds on what Cairn does, built from the prototype.',
        media: m('Cairn film teaser', '/media/cairn/cairn_film_teaser.mp4'),
        video: { src: '/media/cairn/cairn_film_1080.mp4', small: '/media/cairn/cairn_film_720.mp4', large: '/media/cairn/cairn_film_1440.mp4', xl: '/media/cairn/cairn_film_2160.mp4', strip: '/media/cairn/cairn_film_strip.jpg' },
        side: m('Cairn, assign screen', '/media/cairn/cairn_portrait.jpg') },

      { type: 'section', no: '01', title: 'Problem', body: 'Jordan is 28. She has 60,000 photos in iCloud, twelve years of Instagram, two email accounts and a Notes app full of drafts. She had never thought about any of it until a college friend died suddenly. The tools that exist are either buried in Settings and all-or-nothing, like Apple Legacy Contact, or legal and heavy, like online wills. Neither asks the real question: who should get what?' },

      { type: 'section', no: '02', title: 'Two sides of one handover', body: 'Every decision Jordan makes lands on someone else. So the research followed two people: Jordan, who avoids the topic because it feels morbid at 28, and her mother Elena, 59, who would be left with a locked phone. Jordan: “I don’t want my mom scrolling my camera roll. I want her to get the album I’d have made for her.” Elena: “I just wanted her photos. I didn’t know I’d need a lawyer for that.”' },

      { type: 'section', no: '03', title: 'How might we', body: 'How might we help people decide who gets which parts of their digital life, without making them sit down and plan for their death? The answer was to make it small. One question a week, a few minutes each, about one thing Cairn found in your archive.' },

      { type: 'section', no: '04', title: 'What people told us', body: 'Three moderated sessions and an eight-card feature ranking. Giving something to someone and seeing it from their side ranked highest. Everything tied to death, like keyholders and release rules, landed neutral. Sharing is the hook, death is the friction. The safety net needed plain words, trust had to be visible, and the stones carried more meaning than expected.' },

      { type: 'section', no: '05', title: 'Onboarding', body: 'Under three minutes, no full inventory. A privacy promise comes before anything is added, because the first question in testing was “will you sell my data?” Then where your life lives, who matters most, and the two keyholders who confirm before anything is released.' },
      { type: 'full', ratio: 'l', media: m('Onboarding flow, 1.1 to 1.5', '/media/cairn/cairn_flow_onboarding.jpg') },

      { type: 'section', no: '06', title: 'One question a week', body: 'Home opens to your cairn and one dismissible question. 312 photos from Lisbon: give them to someone, keep them private, or delete them after you’re gone. Pick Elena, choose when, add a note. The decision becomes a stone and drops onto the pile.' },
      { type: 'full', ratio: 'l', media: m('Weekly question flow, 2.1 to 2.4', '/media/cairn/cairn_flow_weekly.jpg') },
      { type: 'full', ratio: 'l', media: m('Stone drop', '/media/cairn/cairn_stone_drop_16x10.mp4') },

      { type: 'section', no: '07', title: 'See it from their side', body: 'Every person sees exactly what they will receive, before anything is final. Preview as Elena shows Jordan’s note first, then each item, one at a time.' },
      { type: 'full', ratio: 'l', media: m('People and preview flow, 3.1 to 3.3', '/media/cairn/cairn_flow_people.jpg') },

      { type: 'section', no: '08', title: 'Nothing opens early', body: 'Release rules read as three plain steps. You go quiet for your check-in period. Cairn checks on you first, and replying resets everything. Then both keyholders confirm within 14 days. A broken phone never looks like a goodbye.' },
      { type: 'full', ratio: 'l', media: m('Release rules and check-ins, 5.2 to 6.1', '/media/cairn/cairn_flow_release.jpg') },
      { type: 'full', ratio: 'l', media: m('Release steps light up', '/media/cairn/cairn_release_16x10.mp4') },

      { type: 'section', no: '09', title: 'Receiving', body: 'Elena needs no account and no passwords. A text, a code plus a question only she would know, then Jordan’s letter before anything else. One item at a time, nothing expires, and everything saves to her phone in an album called From Jordan.' },
      { type: 'full', ratio: 'l', media: m('Heir flow, 4.0 to 4.5', '/media/cairn/cairn_flow_heir.jpg') },
      { type: 'full', ratio: 'l', media: m('Jordan left something for you', '/media/cairn/cairn_heir_16x10.mp4') },
      { type: 'full', ratio: 'l', media: m('Archive as a stack of stones, and a received album', '/media/cairn/cairn_archive.jpg') },

      { type: 'section', no: '10', title: 'Brand', body: 'Legacy features live inside big-tech brands, and planning brands read legal or dated. The muted, deep corner was empty. Cairn takes it: Forest Night ink, Understory to Frost greens with sea glass as the only bright moment, PP Neue Montreal set light, and rendered sea glass instead of staged family photos. Objects, not faces.' },
      { type: 'full', ratio: 'l', media: m('Logo build', '/media/cairn/cairn_logo_16x10.mp4') },

      { type: 'section', no: '11', title: 'Motion', body: '38 numbered microinteractions on four motion tokens. Quick, 150ms, for press and hover. Standard, 250ms, for select and toggle. Expressive, a gentle spring, for screens and photos. Settle, a bouncy spring, for stones landing and rules sealing.' },

      { type: 'section', no: '12', title: 'Business', body: 'Free for three recipients. Cairn Plus at $4.99 a month or $39 a year, or $249 for life. Heirs and keyholders never pay. Cairn makes money from subscriptions, not data, and grows through word of mouth after a loss and bundles with insurers and estate planners.' },

      { type: 'section', no: '13', title: 'Takeaways', body: 'The hardest design problem was tone. People leaned in when Cairn was about giving and leaned away when it was about dying, so the product leads with sharing and lets the safety net sit quietly underneath. Plain words did more for trust than any security badge: “check-in period” instead of “silence threshold,” and “Nothing opens until Sam and Marcus confirm.” Next: test with people in their 40s and with heirs and keyholders, not only the people setting it up.' },
    ],
  },

];

export const inProgress = [
  { title: 'Aeternum', meta: 'Thesis, March 2027', line: 'A pharmaceutical brand selling a pill that tells you your afterlife.', image: m('Book photo 4:5') },
];

export const index = [
  { title: 'AIRNY', type: 'Website, live air quality data', year: '2025', href: 'https://dxxidlee.github.io/AIRNY/home/' },
  { title: '20X20', type: 'Interactive website', year: '2025', href: 'https://dxxidlee.github.io/20x20/home_page/' },
  { title: 'Real Estate', type: 'Visualizer for Thomas Maggart', year: '2025' },
  { title: 'EA$T$IDE E$$CO', type: 'Album cover for Kevin Wood$hack', year: '2026' },
  { title: 'Champagne Tears', type: 'Album cover for Daylan Gideon', year: '2025' },
  { title: 'Made by Hob', type: 'Website redesign for SAINTED', year: '2025' },
  { title: 'A Final Summer Sensation', type: 'Poster series for NXGN CBNT', year: '2025' },
  { title: 'Feel The Bass', type: 'Animation', year: '2026' },
  { title: 'PERFECT PIECE', type: 'Website', year: '2025' },
  { title: '0316', type: 'Zine', year: '2025' },
];

// Production: drop every [placeholder] string, deep, so no bracket reaches the page.
const scrub = (v) => typeof v === 'string' ? v.replace(/\s*\[[^\]]*\]/g, '').trim()
  : Array.isArray(v) ? v.map(scrub)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, scrub(x)]))
  : v;
checkDisciplines(projects);
export const visible = projects.filter((p) => p.status === 'live').map(scrub);
