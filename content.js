/*
 * All site content lives here. Edit text, links and projects in this file;
 * app.js turns it into the page. Every fact below comes from Daniel's résumé,
 * his previous portfolio, or his own production documents. Keep it that way.
 */

const DOCS_HOST = 'https://f956a18e-2439-4843-8277-b2f2bb386842.filesusr.com';

export const person = {
  name: 'Daniel Diaz-Rivera',
  short: 'DDR',
  role: 'Producer',
  roleLine: 'Producer · Project Lead',
  positioning: 'I build the structure that lets game teams ship.',
  now: 'Now: Production Lead on Mythbound, coming to Steam in March 2027.',
  intro:
    'Game producer with an M.S. in Interactive Entertainment from UCF’s Florida Interactive Entertainment Academy (December 2026). I have led Unreal Engine teams of 12 to 25 people, shipped on Steam, and taken a multiplayer PvP title into public playtesting. Based in Orlando and open to relocation.',
  email: 'ddiazrivera101@gmail.com',
  phone: '(321) 245-0850',
  phoneHref: 'tel:+13212450850',
  linkedin: 'https://www.linkedin.com/in/ddiazrivera/',
  resume: 'assets/DiazRivera_Resume.pdf',
  produceLede:
    'I run production that takes the best of indie and AAA: the speed and ownership of a small team, with the planning discipline of a large studio. I keep adopting new tools and workflows as they prove themselves, and I lead with ambitious goals rather than playing it safe.',
  location: 'Orlando, Florida',
  relocation: 'Open to relocation',
};

/*
 * Photos of Daniel. Drop a file in assets/img/ and put its path here.
 * While a path is empty the slot stays hidden on the live site; the preview
 * page shows a labelled placeholder so the layout can be reviewed.
 */
export const photos = {
  portrait: { src: '', alt: 'Daniel Diaz-Rivera', label: 'Portrait of Dan' },
  team: { src: '', alt: 'Daniel Diaz-Rivera producing alongside the team', label: 'Dan working with the team' },
  collab: { src: '', alt: 'Daniel Diaz-Rivera collaborating with teammates', label: 'Dan collaborating with people' },
};

/* Career timeline drawn as a Gantt chart. Dates are YYYY-MM. end: null = ongoing. */
export const timeline = {
  from: '2024-07',
  to: '2026-12',
  today: '2026-12',
  bars: [
    { id: 'rockstars', label: 'RockStars!', org: 'Glass Record Studios', role: 'Production Lead', start: '2024-08', end: '2025-04' },
    { id: 'mythbound', label: 'Mythbound', org: 'Skaldforge', role: 'Production Lead', start: '2025-10', end: null, featured: true },
    { id: 'amd-fsr', label: 'AMD FSR Tech Demo', org: 'AMD Orlando', role: 'Project Manager', start: '2026-02', end: '2026-04' },
    { id: 'cats-rats', label: 'Cats, Rats and Wizard Hats', org: 'A Square Games', role: 'Producer Intern', start: '2026-09', end: '2026-11' },
  ],
  milestones: [
    { label: 'B.A. Digital Media, UCF', date: '2025-05' },
    { label: 'M.S. Interactive Entertainment, FIEA', date: '2026-12' },
  ],
};

/*
 * Production documents. `href` links to the original file. Cards without an
 * href are shown as evidence described in the case study, with no download.
 */
export const docs = [
  // Plan
  { id: 'rs-sow', phase: 'plan', type: 'DOC', project: 'rockstars', title: 'Statement of Work',
    what: 'Scope, deliverables, role responsibilities and success metrics for the whole project.',
    why: 'Became the baseline every other RockStars! document was built from, so scope arguments had a written answer.',
    href: `${DOCS_HOST}/ugd/2bd265_3da174d764ac441b97ec1499129bc06b.docx?dn=RockStars%21_SoW.docx` },
  { id: 'rs-contract', phase: 'plan', type: 'DOC', project: 'rockstars', title: 'Team Contract',
    what: 'Roles, communication protocols, accountability structures and chains of responsibility.',
    why: 'Let new members understand expectations and team culture on day one, which mattered when five people joined in Sprint 5.',
    href: `${DOCS_HOST}/ugd/2bd265_0bfac3e7594e4f22ae57ea8d8338fcce.docx?dn=Team%20Contract.docx` },
  { id: 'mb-gantt', phase: 'plan', type: 'SHEET', project: 'mythbound', title: 'Backlog + Gantt',
    what: 'Product backlog and Gantt chart for a 23-week cycle, mapping critical-path dependencies across Art, Programming and Design.',
    why: 'Included a risk analysis framework so technical bottlenecks in a networked game were addressed before they blocked other departments.',
    href: `${DOCS_HOST}/ugd/2bd265_50eac126ef9a43ff91281a864cc1b937.xlsx?dn=Project%20Backlog%20%2B%20Gantt.xlsx` },
  { id: 'rs-gantt', phase: 'plan', type: 'SHEET', project: 'rockstars', title: 'Project Gantt',
    what: 'Milestones, dependencies and deliverables across the 32-week cycle.',
    why: 'Kept up to date through development so the schedule always matched the actual state of the build.',
    href: `${DOCS_HOST}/ugd/2bd265_6fc3c30757634a3dbc55c0494b0ca5bd.xlsx?dn=GlassRecordStudios_Gantt.xlsx` },
  { id: 'rs-backlog', phase: 'plan', type: 'DOC', project: 'rockstars', title: 'Product Backlog',
    what: 'Prioritized Agile backlog of features and tasks.',
    why: 'Carried the risk management and contingency plans, so cuts were decided ahead of time.',
    href: `${DOCS_HOST}/ugd/2bd265_833f451b97164ddb9582fefa60d3956e.docx?dn=RockStars%21%20Product%20Backlog.docx` },
  { id: 'rs-gdd', phase: 'plan', type: 'DOC', project: 'rockstars', title: 'Game Design Document',
    what: 'A living reference across every discipline.',
    why: 'Balanced creative vision against production feasibility in one place the whole team could check.',
    href: `${DOCS_HOST}/ugd/2bd265_fbf3a8e66f314a61948af24a7397b528.docx?dn=RockStars%21_GDD.docx` },
  { id: 'rs-asg', phase: 'plan', type: 'DOC', project: 'rockstars', title: 'Art Style Guide',
    what: 'Written with the creative director: references, palettes, tone, polycount budgets, scale, pipelines and tools.',
    why: 'Turned taste into technical constraints artists could hit consistently.',
    href: `${DOCS_HOST}/ugd/2bd265_6bc8f5ab926840a2bf351ece4dc31830.docx?dn=RockStars%21_ASG.docx` },
  { id: 'mb-asg', phase: 'plan', type: 'DOC', project: 'mythbound', title: 'Art Style Guide: “Grim Stylized”',
    what: 'PBR workflows and the “Grim Stylized” visual pillars.',
    why: 'Written to onboard contractors and keep visuals consistent across a distributed team.' },

  { id: 'cr-gantt', phase: 'plan', type: 'SHEET', project: 'cats-rats', title: 'Macro Gantt',
    what: 'Every Jira epic and task laid across six sprints, from the first week of September to the final presentation.',
    why: 'Scheduling was automated from Jira CSV exports, so the schedule never drifted from the board.' },

  // Track
  { id: 'mb-preprod', phase: 'track', type: 'PDF', project: 'mythbound', title: 'Pre-Production Sprint Log',
    what: 'Meeting structure plus Sprint 1–3 goals and deliverables for every department.',
    why: 'Sprints 1–4 were planned up front to reach a testable multiplayer base.',
    href: `${DOCS_HOST}/ugd/2bd265_96e10215c4e44df8b17a4b38c58d3190.pdf` },
  { id: 'mb-prod', phase: 'track', type: 'PDF', project: 'mythbound', title: 'Production Sprint Log',
    what: 'Department deliverables for the production sprints, through polish and fallback planning.',
    why: 'Sprints 5–10 were added mid-project from measured velocity and capacity.',
    href: `${DOCS_HOST}/ugd/2bd265_ed865509a0b64f5f973a025a2cf45730.pdf` },
  { id: 'rs-burndown', phase: 'track', type: 'SHEET', project: 'rockstars', title: 'Burndown Chart',
    what: 'Overall progress and sprint effectiveness over time.',
    why: 'Used to make data-informed changes to scope, workload and deadlines.',
    href: `${DOCS_HOST}/ugd/2bd265_b7214366f50f4a2fa376b9e80b897e2a.xlsx?dn=RockStars%21_Burndown_Chart.xlsx` },
  { id: 'mb-assets', phase: 'track', type: 'SHEET', project: 'mythbound', title: 'Asset Database',
    what: 'Hundreds of 2D, 3D, sound and VFX deliverables with a naming convention and status pipeline.',
    why: 'Source of truth for scope and quotas, tracking the handoffs between modeling, texturing and engine implementation.',
    href: `${DOCS_HOST}/ugd/2bd265_4a60d4bde4de4cc3a056f7f3deae0094.xlsx?dn=Asset%20Database.xlsx` },
  { id: 'rs-time', phase: 'track', type: 'DOC', project: 'rockstars', title: 'Time Tracking Records',
    what: 'Weekly workload tracking comparing actual hours with estimates and quotas.',
    why: 'Supported performance reviews and showed where estimates were drifting.',
    href: `${DOCS_HOST}/ugd/2bd265_8a1ca7bc5c5a4a358e8fed27c248ad5f.docx?dn=TMCC_Reformat_Binders.docx` },
  { id: 'amd-velocity', phase: 'track', type: 'SHEET', project: 'amd-fsr', title: 'Velocity Tracking',
    what: 'Weekly workload and contributions in Sprint Points, estimates against actuals.',
    why: 'Fed feature and risk assessment for an external stakeholder with a fixed deadline.' },
  { id: 'cr-audio', phase: 'track', type: 'SHEET', project: 'cats-rats', title: 'Audio List + Voice Line Sheet',
    what: '103 sounds and 214 files specified by category, priority and variations, plus every announcer line with its trigger and delivery.',
    why: 'Split audio into MVP, Polish and Stretch so sourcing followed the scope tiers in the design document.' },
  { id: 'cr-assets', phase: 'track', type: 'SHEET', project: 'cats-rats', title: 'Asset Database',
    what: 'Characters, staffs and environment pieces with status, priority, poly budget, assignee and requester.',
    why: 'Made scope cuts visible: cancelled pieces stayed on the sheet next to what shipped.' },

  // Quality and communication
  { id: 'mb-bugs', phase: 'quality', type: 'SHEET', project: 'mythbound', title: 'Bug Report Form',
    what: 'Central bug system with severity levels, reproduction steps and platform tags.',
    why: 'Let engineers prioritize blockers like networking desyncs and collision failures.',
    href: `${DOCS_HOST}/ugd/2bd265_7dd1f3a1cf1949c1b2e77e6d7c4d3eed.xlsx?dn=Bug%20Report.xlsx` },
  { id: 'rs-dialogue', phase: 'quality', type: 'SHEET', project: 'rockstars', title: 'Dialogue Analysis',
    what: 'Playtest data syncing narrative pacing with player movement, mapping lines to gameplay triggers.',
    why: 'Time-budgeted 60 dialogue events; 55 of 57 timed events landed within budget, so players could not outrun critical lines.',
    href: `${DOCS_HOST}/ugd/2bd265_23e8d58c661f4f4eb9dfb9a6157b3132.xlsx?dn=Dialogue%20Analysis%20Sheet.xlsx` },
  { id: 'amd-checkpoints', phase: 'quality', type: 'DECK', project: 'amd-fsr', title: 'Stakeholder Checkpoint Decks',
    what: 'One presentation per checkpoint: progress, issues and risks, schedule adherence, next steps.',
    why: 'Kept AMD and its subject-matter experts aligned through to a well-received final review.' },
  { id: 'mb-status', phase: 'quality', type: 'DECK', project: 'mythbound', title: 'Stakeholder Status Updates',
    what: 'Multi-department progress combined into high-level showcases.',
    why: 'As main presenter, communicated the game’s “Core Feel” and technical velocity to keep stakeholders aligned.' },
  { id: 'mb-mocap', phase: 'quality', type: 'LIST', project: 'mythbound', title: 'Motion Capture Shot Lists',
    what: 'Props, backlog animations, actors and naming conventions for each session.',
    why: 'Made sure captured animation dropped cleanly into the Motion Matching and blending pipeline.' },
  { id: 'cr-playtests', phase: 'quality', type: 'DOC', project: 'cats-rats', title: 'Playtest Itineraries',
    what: 'Per-build test plans listing each merged change, who verifies it, and the known issues going in.',
    why: 'Every merged task was stress tested by the team before the next build moved forward.' },
];

export const docPhases = [
  { id: 'plan', label: 'Plan', note: 'Scope, schedule, vision' },
  { id: 'track', label: 'Track', note: 'Sprints, velocity, assets' },
  { id: 'quality', label: 'Verify + Communicate', note: 'Bugs, playtests, stakeholders' },
];

/* Leadership principles. Each is backed by something Daniel actually did. */
export const principles = [
  { title: 'People first', body: 'I lead by building trust, accountability and a standard of excellence. Emotional intelligence, communication and empathy are production tools.',
    proof: 'Held a 25-person team together through turnover and morale shifts in the largest cohort in FIEA history.' },
  { title: 'Structure that frees people', body: 'Clear documents, contracts and pipelines remove ambiguity so artists, designers and engineers can spend their energy on the game.',
    proof: 'Restructured documentation and asset pipelines so in-house developers and remote contractors worked from one source of truth.' },
  { title: 'Decide with data', body: 'Velocity, capacity, time tracking and playtest analytics show me where a project actually stands.',
    proof: 'Planned Mythbound Sprints 5–10 mid-project from measured velocity and capacity.' },
  { title: 'Close the loop', body: 'Stakeholders, leads and the team should never be surprised. I keep as much of that communication face to face as I can.',
    proof: 'Moved weekly meetings in person on RockStars! and Mythbound, which improved cross-department communication.' },
];

/* Meeting cadence, from the Mythbound sprint log. Day positions are illustrative. */
export const cadence = {
  days: 14,
  lanes: [
    { id: 'team', label: 'Whole team' },
    { id: 'leads', label: 'Leads' },
    { id: 'dept', label: 'Departments' },
  ],
  events: [
    { lane: 'team', name: 'Sprint Kickoff', len: '~1 hr', days: [1], detail: 'Project overview, last sprint’s postmortem, this sprint’s goals and features, preview of the next.' },
    { lane: 'team', name: 'In-person Scrum', len: '~30 min', days: [2, 4, 9, 11], short: true, detail: 'Status stand-up followed by an open break. Some sessions double as internal playtests or focus-group tests.' },
    { lane: 'team', name: 'Sprint Interim', len: '~45 min', days: [5, 12], detail: 'Weekly progress check, blockers, and orientation for the week ahead.' },
    { lane: 'leads', name: 'Weekly Retro', len: '30–60 min', days: [7], detail: 'Leads only, Sundays in week one: progress trends, team performance and realignment.' },
    { lane: 'leads', name: 'Retro + Planning', len: '1–2 hr', days: [14], detail: 'Retrospective, then tasks created with sprint points and priority, and handed to the Development Director.' },
    { lane: 'dept', name: 'Department sync', len: '30–90 min', days: [3, 8, 10], short: true, detail: 'Subject-specific sessions scheduled from that sprint’s content.' },
  ],
  async: 'Plus a daily asynchronous scrum in a Discord forum.',
};

export const tools = [
  { group: 'Production + data', items: ['Jira', 'ClickUp', 'Excel', 'Google Sheets + Apps Script', 'Microsoft Office', 'Clockify'] },
  { group: 'Engine + pipeline', items: ['Unreal Engine 5', 'Unity', 'Perforce', 'GitHub', 'Steamworks'] },
  { group: 'Creative', items: ['Photoshop', 'Premiere Pro', 'Maya', 'Vicon Shogun', 'PowerPoint', 'Canva'] },
  { group: 'Methods', items: ['Scrum', 'Agile', 'Kanban', 'Waterfall', 'Risk + contingency', 'Roadmapping', 'Playtest synthesis', 'VO + mocap direction'] },
];

export const experience = [
  { org: 'Skaldforge', role: 'Production Lead', project: 'Mythbound', dates: 'Oct 2025 – Present', projectId: 'mythbound',
    points: [
      'Led a 25-person multidisciplinary team and remote contributors on a free-to-play 4v4 PvP Unreal Engine 5 title',
      'Ran playtests with 90+ players and built the intake and analysis pipeline that set sprint priorities by build',
      'Drove sprint commitments with capacity planning, velocity tracking and backlog refinement in Jira and Excel',
      'Turned competing proposals on complex features into scoped decisions in cross-department design discussions',
      'Recruited and managed remote artists to cover an art shortage while keeping one visual style',
      'Ran voice actor auditions and casting, and directed the voice-over sessions',
      'Ran Steamworks setup, builds and trailers, managing early access and playtest windows ahead of a March 2027 release',
    ] },
  { org: 'A Square Games and Simulation', role: 'Producer Intern', project: 'Cats, Rats and Wizard Hats', dates: 'Sep 2026 – Nov 2026', projectId: 'cats-rats',
    points: [
      'Owned DevOps, content integration and bug triage for a competitive Unity multiplayer shooter on Photon Fusion 2',
      'Maintained Jira epics, dependencies and milestones, plus a Gantt workbook with CSV-automated scheduling',
      'Built the team’s capacity planner and sent a weekly status report on progress, risks and scope to studio leadership',
    ] },
  { org: 'AMD Orlando (FIEA client project)', role: 'Project Manager', project: 'FSR Tech Demo', dates: 'Feb 2026 – Apr 2026', projectId: 'amd-fsr',
    points: [
      'Led a 12-person FIEA team building a technical demo of AMD’s FSR Redstone technology for AMD',
      'Served as liaison between AMD stakeholders, subject-matter experts and developers, turning technical needs into scoped work',
      'Delivered all stakeholder requirements and stretch goals within constraints and timeline',
      'Presented milestones, risks and results at stakeholder reviews, and kept a risk register with contingency plans',
    ] },
  { org: 'Glass Record Studios', role: 'Production Lead', project: 'RockStars!', dates: 'Aug 2024 – Apr 2025', projectId: 'rockstars',
    points: [
      'Led a 15-person team through a full Unreal Engine cycle, from concept to Steam release',
      'Ran Scrum ceremonies and kept roadmaps, GDDs, Gantt charts, risk registers and backlogs in ClickUp',
      'Built a dialogue analysis sheet time-budgeting 60 dialogue events; 55 of 57 timed events landed within budget',
      'Drafted and revised dialogue, and directed voice-over and motion capture sessions from my own shot lists',
      'Managed the Steamworks store page, release builds and launch trailers',
    ] },
];

export const education = [
  { school: 'Florida Interactive Entertainment Academy (UCF)', degree: 'M.S. Interactive Entertainment', date: 'Dec 2026', gpa: '3.95' },
  { school: 'University of Central Florida', degree: 'B.A. Digital Media', date: 'May 2025', gpa: '3.92' },
];

export const about = {
  quote: 'I lead people first, then protect their time with clear structure and honest data.',
  paragraphs: [
    'What pulls me in is the creative process itself: how artists, designers, engineers and writers turn a shared idea into something people can play. I wanted to understand every one of those disciplines, and the role that let me work alongside all of them was production.',
    'My job is to build trust, accountability and a standard of excellence. I treat emotional intelligence, communication and empathy as core production skills.',
    'The moment I am proudest of is keeping the Mythbound team committed through turnover and morale shifts, by building a culture transparent enough that people stayed until the end.',
  ],
};

/*
 * Projects, in order of professional relevance. `tier` sets visual weight:
 * 1 = featured, 2 = major, 3 = supporting.
 */
export const projects = [
  {
    id: 'mythbound', ticket: 'MB-01', tier: 1,
    title: 'Mythbound',
    logo: 'assets/brand/mythbound-logo-trim.webp',
    tagline: 'A competitive Norse arena brawler where the Bound fight for glory under the sponsorship of the gods.',
    studio: 'Skaldforge', role: 'Production Lead',
    meta: { Team: '25 + remote contributors', Engine: 'Unreal Engine 5.7', Genre: 'Free-to-play 4v4 PvP arena brawler', Platform: 'PC (Steam)', Release: 'March 2027', Status: 'Public playtesting' },
    status: 'Playtesting',
    cover: 'assets/img/mb-champions-clash.webp',
    preview: 'assets/video/mb-hero-loop.mp4',
    link: { label: 'Steam page', href: 'https://store.steampowered.com/app/5049770/Mythbound/' },
    previewPoster: 'assets/video/mb-hero-loop.webp',
    summary: 'My FIEA capstone and the largest team I have led. Production on a networked UE5 brawler with three modes, four playable Bound and three arenas, built by a cross-functional team with remote contributors. Now in public playtesting on Steam ahead of a March 2027 release.',
  },
  {
    id: 'amd-fsr', ticket: 'AMD-02', tier: 2,
    title: 'AMD FSR Tech Demo',
    tagline: 'A malleable UE 5.7 demo showing the strengths and limits of AMD’s latest FSR technology.',
    studio: 'AMD Orlando', role: 'Project Manager',
    meta: { Team: '12', Engine: 'Unreal Engine 5.7', Genre: 'Technical demo', Platform: 'PC', Duration: '12 weeks', Status: 'Complete' },
    status: 'Complete',
    art: 'upscale',
    summary: 'An external-stakeholder project with subject-matter experts and a hard performance target. Delivered every requirement and stretch goal while leading Mythbound in parallel.',
  },
  {
    id: 'rockstars', ticket: 'RS-03', tier: 2,
    title: 'RockStars!',
    tagline: 'A 3D action-adventure about a wandering space hippie reuniting a scattered band on an alien planet.',
    studio: 'Glass Record Studios', role: 'Production Lead',
    meta: { Team: '15', Engine: 'Unreal Engine 5.4', Genre: '3D action-adventure', Platform: 'PC', Duration: '32 weeks', Status: 'Shipped on Steam' },
    status: 'Shipped',
    cover: 'assets/img/rs-mic.webp',
    preview: 'assets/video/rs-mic.mp4',
    studioLogo: 'assets/brand/glass-record.webp',
    link: { label: 'Steam page', href: 'https://store.steampowered.com/app/3629470/RockStars/' },
    summary: 'My first year-long Unreal production and the fullest documentation set I have built, from Statement of Work to burndown. Includes motion capture direction from my own shot lists.',
  },
  {
    id: 'cats-rats', tier: 2,
    title: 'Cats, Rats and Wizard Hats',
    tagline: 'A 5v5 wizard shooter: Cats against Rats, with fast old-school movement and spells you can fire or consume.',
    studio: 'A Square Games and Simulation', role: 'Producer Intern',
    meta: { Team: '9', Engine: 'Unity + Photon Fusion 2', Genre: 'Competitive multiplayer FPS', Platform: 'PC', Duration: '6 sprints (Sep–Nov 2026)', Status: 'Complete' },
    status: 'Complete',
    art: 'board',
    summary: 'Production at a professional studio for a team of nine: capacity planning, the Jira board and Gantt, weekly status reports to studio leadership, DevOps, content integration and bug triage on a networked team shooter.',
  },
];

/*
 * Case studies. Each is a list of blocks rendered in order.
 * Block types: text, points, patch, video, sprints, pipeline, gallery, decisions, docs, quote, goals.
 */
export const caseStudies = {
  mythbound: {
    hero: { image: 'assets/img/mb-arena-himinbjorg.webp', alt: 'Mythbound: the palace of Himinbjorg beneath a frozen World Tree' },
    blocks: [
      { type: 'text', kicker: 'Brief', title: 'The game',
        body: [
          'Mythbound is a competitive multiplayer arena brawler set in a Norse world. Contestants called the Bound give their souls to compete for glory, each sponsored by a god: Thor, Loki, Njord or Hel. Matches mix parkour movement, close-range melee and god-granted abilities across three arenas: Midgard, Helheim and Himinbjorg.',
          'The featured mode, Relic Rush, is a 4v4 objective mode: two teams fight over a central relic while defending goals of their own. Team Deathmatch and Free For All round out the modes.',
        ] },
      { type: 'video', src: 'assets/video/mythbound-trailer.mp4', poster: 'assets/video/mythbound-trailer.webp', captions: 'assets/video/mythbound-trailer.en.vtt', caption: 'Mythbound trailer. Video © Skaldforge.' },
      { type: 'patch', kicker: 'Results', title: 'Vertical slice → Alpha',
        intro: 'The vertical slice landed about a month ahead of schedule for alpha delivery. At alpha, every original goal was met and exceeded inside the expected window, and stakeholders praised the result.',
        rows: [
          ['Playable Bound', '2', '4'],
          ['Sponsor abilities', '2', '8'],
          ['Movement abilities', '4', '4'],
          ['Combat abilities', '2', '2'],
          ['Game modes', '1 · Free For All', '3 · Added Team Deathmatch and Relic Rush'],
          ['Arenas', '3 · Blocked out and set dressed', '3 · Polished'],
        ],
        from: 'Vertical slice', to: 'Alpha' },
      { type: 'gallery', layout: 'modes', items: [
          { video: 'assets/video/mb-relic-rush.mp4', poster: 'assets/video/mb-relic-rush.webp', label: 'Relic Rush' },
          { video: 'assets/video/mb-team-deathmatch.mp4', poster: 'assets/video/mb-team-deathmatch.webp', label: 'Team Deathmatch' },
          { video: 'assets/video/mb-free-for-all.mp4', poster: 'assets/video/mb-free-for-all.webp', label: 'Free For All' },
        ], caption: 'Playtest captures with the live HUD. Hover or focus to play.' },
      { type: 'pipeline', kicker: 'Pipeline', title: 'From greybox to arena',
        intro: 'Level and character work moved through defined stages, tracked in an asset database with a naming convention and status pipeline.',
        rows: [
          { label: 'Arena', steps: [
            { img: 'assets/img/mb-dev-arena-blockout-greybox.webp', label: 'Greybox blockout' },
            { img: 'assets/img/mb-dev-midgard-early-prototype.webp', label: 'Early prototype' },
            { img: 'assets/img/mb-dev-midgard-set-dressing.webp', label: 'Set dressing' },
            { img: 'assets/img/mb-arena-midgard.webp', label: 'Final capture' },
          ] },
          { label: 'Character', steps: [
            { img: 'assets/img/mb-dev-concept-eirik.webp', label: 'Concept · Eirik' },
            { img: 'assets/img/mb-dev-sculpt-skari.webp', label: 'Sculpt · Skari' },
            { img: 'assets/img/mb-dev-cast-scale-chart.webp', label: 'Cast scale check' },
            { img: 'assets/img/mb-char-eirik.webp', label: 'Final render · Eirik', contain: true },
          ] },
        ],
        caption: 'Development captures © Skaldforge.' },
      { type: 'points', kicker: 'Role', title: 'What I owned as Production Lead',
        intro: 'I ran production for a team of 25 plus remote contributors, across gameplay, networking, animation, art, design, sound and QA.',
        items: [
          ['Planning', 'Sprint planning plus task, capacity and velocity tracking in Jira, ClickUp, Excel and Google Sheets.'],
          ['Delegation', 'Detailed tasks with estimates, descriptions, dates and dependencies, broken into smaller milestones, approved daily.'],
          ['Ceremonies', 'Bi-weekly sprint planning and retrospectives with department leads, weekly in-person meetings, and scrums.'],
          ['Risk', 'Risk management processes, plus analysis of production health data to improve team efficiency.'],
          ['Playtesting', 'Ran playtests with 90+ players and built the intake and analysis pipeline that set sprint priorities by build.'],
          ['Design calls', 'Led cross-department discussions on complex features, turning competing proposals into scoped decisions.'],
          ['Art coverage', 'Recruited and managed remote artists to cover an art shortage, keeping one visual style across environments.'],
          ['Voice-over', 'Ran auditions and casting for local and remote voice actors, and directed their sessions.'],
          ['Steam', 'Steamworks setup, builds and trailers, plus early access and playtest windows before the March 2027 release.'],
          ['Stakeholders', 'Main presenter for stakeholder reviews, milestone presentations and status updates.'],
          ['Funding', 'Operational budgets for funding proposals, factoring market research, ARPPU and other KPIs.'],
        ] },
      { type: 'sprints', kicker: 'Planning', title: 'How the cycle was planned',
        intro: 'I built the roadmap for a 23-week cycle with sprint goals and department deliverables. Sprints 1–4 were planned up front to reach a testable multiplayer base. Sprints 5–10 were added mid-project, based on measured velocity and capacity.',
        sprints: [
          { n: 1, goal: 'Foundation and core feel', items: ['Testable base mechanics in multiplayer', 'Playground level and action blocking', 'Rigged character template', 'Contracted talent onboarded'] },
          { n: 2, goal: 'A full game loop', items: ['Free For All mode set up', 'Game flow from title screen to match end', 'Dynamic camera and sponsor system', 'First Bound fully rigged and in engine'] },
          { n: 3, goal: 'Abilities and final-art targets', items: ['Ability system and movement abilities', 'Pocket scenes lit and dressed to final art', 'Two Bound textured and playable', 'Audio and VFX implementation passes'] },
          { n: '4–10', goal: 'Production → polish', items: ['Networking optimization for online play', 'Combat refinement and new modes', 'One priority level finalized per sprint', 'Fallback scope planned for the polish sprint'] },
        ],
        doc: 'mb-preprod' },
      { type: 'points', kicker: 'Systems', title: 'The production system',
        items: [
          ['Task management', 'Jira and ClickUp boards with estimates, descriptions, dates and dependencies, monitored and approved daily.'],
          ['Time tracking', 'Weekly workloads in Clockwork Pro and Clockify, actual hours against estimates and quotas for reviews and capacity planning.'],
          ['Asset database', 'Hundreds of 2D, 3D, sound and VFX deliverables with naming rules and status stages from modeling to engine.'],
          ['Bug reporting', 'A central form with severity, reproduction steps and platform tags so engineers could triage desyncs and collision failures.'],
        ] },
      { type: 'points', kicker: 'Creative', title: 'Creative documentation I wrote',
        items: [
          ['Game design pitch', 'Core vision, the Sponsor System, Motion Matching and GAS abilities, the game’s pillars and its “Core Feel”.'],
          ['System design', 'Mathematical models for every mechanic: combos for 4 weapons, 8 abilities across 4 properties, and stamina-based movement, so the team could experiment fast without breaking balance.'],
          ['Art style guide', 'PBR workflows and “Grim Stylized” pillars, written to onboard contractors to a consistent look.'],
          ['Motion capture', 'Shot lists covering props, backlog animations, actors and naming. I directed the sessions and made sure the data fit the Motion Matching pipeline.'],
        ] },
      { type: 'decisions', kicker: 'Challenges', title: 'Hard problems and what I did',
        items: [
          { problem: 'The team grew from 15 on RockStars! to 25, with remote contractors.', action: 'Restructured documentation and asset pipelines so in-house and remote staff worked from the same source of truth, and wrote the art style guide specifically to onboard contractors.' },
          { problem: 'Multiplayer UE5 work was new technical ground for me.', action: 'Learned Perforce, Jira and UE5 multiplayer systems, and worked closely with specialists who had deeper expertise to clear technical blockers quickly.' },
          { problem: 'Turnover and morale shifts in the largest cohort in FIEA history.', action: 'Treated conflict navigation as core production work and built a transparent, resilient culture. The team stayed committed until the end.' },
          { problem: 'Keeping six disciplines aligned week to week.', action: 'Moved weekly meetings in person and ran open retrospectives aimed at process change. Communication between departments improved.' },
        ] },
      { type: 'docs', kicker: 'Evidence', title: 'Documents from this project', project: 'mythbound' },
      { type: 'quote', body: 'Mythbound tested my leadership at scale. The achievement I am proudest of is conflict navigation and resolution: building a culture transparent and resilient enough that the team stayed committed until the end.' },
    ],
  },

  'amd-fsr': {
    blocks: [
      { type: 'goals', kicker: 'Brief', title: 'Stakeholder goals',
        items: [
          'Develop a malleable UE 5.7 demo that highlights the strengths and weaknesses of the latest FSR technology',
          'Build and iterate on an existing project foundation',
          'Integrate the latest FSR4 plugin',
          'Hit 60 fps without ray tracing and with FSR on the provided AMD hardware',
        ],
        result: 'All initial goals and stretch goals met. The final stakeholder presentation was well received.' },
      { type: 'points', kicker: 'Role', title: 'How I ran it',
        items: [
          ['Stakeholder checkpoints', 'A presentation for every checkpoint: progress, issues and risks, schedule adherence and next steps.'],
          ['Task management', 'Tasks in ClickUp and Excel with estimates, descriptions, dates and dependencies, approved daily.'],
          ['Velocity tracking', 'Weekly Sprint Point tracking, estimates against actuals, to assess features and risk.'],
          ['Scrum + meetings', 'Regular scrums plus weekly in-person meetings with developers and SMEs.'],
          ['Planning + retro', 'Bi-weekly sessions turning goals into estimated, prioritized Sprint Points.'],
          ['Risk', 'A backlog with risk protocols for high-risk, high-impact items, and contingency plans kept in a registry.'],
        ] },
      { type: 'decisions', kicker: 'Challenges', title: 'What made it hard',
        items: [
          { problem: 'The work tested hardware limits in an area outside my expertise.', action: 'Learned frame generation and upscaling, and worked closely with AMD’s subject-matter experts. Leading work outside my own expertise was the most valuable lesson.' },
          { problem: 'It ran at the same time as Mythbound.', action: 'Ran both productions at once. I still count the AMD demo as the smoothest-running project I have led.' },
        ] },
      { type: 'docs', kicker: 'Evidence', title: 'Documents from this project', project: 'amd-fsr' },
    ],
  },

  rockstars: {
    hero: { image: 'assets/img/rs-mic.webp', alt: 'RockStars! development capture: the player facing an Erg Crawler on the alien planet' },
    blocks: [
      { type: 'text', kicker: 'Brief', title: 'The game',
        body: [
          'After their ship crash-lands on an alien planet, a wandering space hippie has to find the band members scattered across its surface. The game is built around unique instruments and abilities, varied platforming, rhythmic combat, environmental interaction, diverse enemies and a multi-phase final boss.',
          'It shipped on Steam with three marketing pieces: a launch trailer, a gameplay montage and a developer documentary.',
        ] },
      { type: 'points', kicker: 'Role', title: 'What I owned as Production Lead',
        items: [
          ['Scope', 'Wrote the Statement of Work and Team Contract that every other document was built from.'],
          ['Scrum', 'Ran Scrum ceremonies and cross-disciplinary collaboration across departments, with weekly in-person meetings.'],
          ['Schedule', 'Managed schedules, milestones and the prioritized backlog in ClickUp, with a living Gantt and burndown.'],
          ['Narrative', 'Built a dialogue analysis sheet time-budgeting 60 dialogue events from playtest data; 55 of 57 timed events landed within budget. Drafted and revised dialogue.'],
          ['Voice + mocap', 'Directed voice-over booth sessions and motion capture sessions from my own shot lists.'],
          ['Steam launch', 'Managed the Steamworks store page, release builds and launch trailers.'],
          ['Time tracking', 'Weekly workload tracking in ClickUp and Clockify against estimates and quotas.'],
        ] },
      { type: 'decisions', kicker: 'Challenges', title: 'What I learned leading it',
        items: [
          { problem: 'My longest, largest-scope project so far, with more room for miscommunication.', action: 'Invested in early, in-depth documentation so decisions were written down before they were needed.' },
          { problem: 'Five new members joined in Sprint 5.', action: 'Onboarded them quickly to the pipeline and team culture, using the Team Contract as the starting point.' },
          { problem: 'The first project with a strong narrative focus, including cutscenes.', action: 'Set up narrative pipelines and learned motion capture acting and directing.' },
        ] },
      { type: 'docs', kicker: 'Evidence', title: 'Documents from this project', project: 'rockstars' },
    ],
  },

  'cats-rats': {
    blocks: [
      { type: 'text', kicker: 'Brief', title: 'The game',
        body: [
          'Cats, Rats and Wizard Hats is a first-person team shooter where two teams of five wizards, the Cats and the Rats, fight in a stylized arena. It started life as “Quake with Wizards”: old-school movement with air strafing, bunny hopping, wall riding and boost pads, paired with spells instead of guns.',
          'Every spell has two uses. Lightning, Fire and Grass each fire normally like a familiar weapon, or can be consumed for a bigger effect that removes the spell from your hand. Players host peer-to-peer lobbies and share a join code with friends.',
        ] },
      { type: 'points', kicker: 'Role', title: 'What I owned as Producer Intern',
        intro: 'A team of nine (five programmers, three artists and an animator) over six sprints, from early September to a final presentation at the end of November.',
        items: [
          ['Capacity planning', 'Designed a Google Sheets interface that serves as the master capacity planner for individual sprints and features.'],
          ['Jira + Gantt', 'Maintained Jira epics, dependencies and milestones, plus a Gantt workbook with CSV-automated scheduling.'],
          ['Reporting', 'Sent a weekly status report on progress, risks and scope to studio leadership.'],
          ['Pipeline', 'Owned DevOps, content integration and bug triage for a Unity multiplayer shooter on Photon Fusion 2.'],
          ['Audio scope', 'Specified the audio list and announcer voice lines, tiered by MVP, Polish and Stretch to match the design document.'],
          ['Playtesting', 'Stress tested each build against its playtest itinerary, including menu flow and camera transitions.'],
        ] },
      { type: 'goals', kicker: 'Scope', title: 'What the minimum viable product had to hold',
        items: ['One map built for 5v5 movement-shooter play', 'Three spells that can be picked up in the match', 'Team deathmatch', 'Fully networked multiplayer', 'Simple HUD: timer, kill counter, current spell'] },
      { type: 'docs', kicker: 'Evidence', title: 'Documents from this project', project: 'cats-rats' },
    ],
  },
};
