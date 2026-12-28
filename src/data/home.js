// The home page's words. The icons are named here and looked up in Icon.jsx.
// A tile's text may be a list: words, and [icon, word] for a word with its
// icon before it. A `wide` tile takes two columns, with `chips` under its text;
// the last of an odd number of them takes the whole row.

export const promises = [
  {
    icon: 'dns',
    title: 'Self-hosted',
    text: 'Open source, on your own servers or in your own cloud. Your community’s posts stay with you, under your rules.',
  },
  {
    icon: 'public',
    title: 'Globally connected',
    text: 'ActivityPub and the AT Protocol are built in: your server reaches the fediverse and Bluesky, and each person chooses whether to take part.',
  },
  {
    icon: 'schedule',
    title: 'Chronological feeds',
    text: 'Every feed, including the ones people build, shows posts in the order they were posted. Nothing is ranked to keep you scrolling.',
  },
];

export const features = [
  { icon: 'person', title: 'People', text: 'Profiles with posts, photos and an About card.' },
  { icon: 'groups', title: 'Groups', text: 'Spaces with followers, for seminars, labs, desks and teams.' },
  { icon: 'event', title: 'Events', text: 'What is on, for anyone to find, and who is going.' },
  { icon: 'rss', title: 'Channels', text: 'Organizations and projects posting as themselves, apart from anyone’s own feed; a blog’s RSS, Atom or JSON feed too, if they like.' },
  { icon: 'article', title: 'Text', text: 'Short notes, long articles and topics, with drafts.' },
  { icon: 'photo', title: 'Media', text: 'Photos, audio, video and GIFs: up to twenty photos or recordings in a post, each described or named; sound that plays on as you move from page to page.' },
  { icon: 'label', title: 'Tagging', text: [['tag', 'Hashtags'], ', ', ['place', 'locations'], ', citations, and people in photos, with their approval.'] },
  { icon: 'visibility', title: 'Audiences', text: 'Choose who sees each post: public, signed-in people, followers, people you follow, mutuals, or only you.' },
  { icon: 'feed', title: 'Chronological feeds', text: 'Including the ones people make for themselves, from profiles, hashtags, words and locations.' },
  { icon: 'search', title: 'Search', text: 'Results ranked by the graph and fine-tuned by each person.' },
  { icon: 'explore', title: 'Recommendations', text: 'Who to follow, and posts related to the one you read, worked out from the graph, each with its reason.' },
  { icon: 'notifications', title: 'Notifications', text: 'Grouped, answered in place, and never emailed.' },
  {
    icon: 'travel_explore',
    title: 'Explore',
    text: 'What there is on a server, open to anyone deciding whether to join: only those who chose to be found, newest first, never ranked.',
    wide: true,
    chips: [
      'Posts',
      'People',
      'Groups',
      'Events',
      'Channels',
      'Hashtags',
      'Locations',
    ],
  },
  {
    icon: 'collection',
    title: 'Collections',
    text: 'Posts gathered and put in order: a reading list, the best of a year, the work of a project. Collections, and timelines read down a line of dates, curated from any post or made from hashtags and locations, kept a draft until published, and kept from other servers as they are there.',
    wide: true,
    chips: [
      'Notes',
      'Articles',
      'Photos',
      'Videos',
      'Sounds',
      'Topics',
    ],
  },
  { icon: 'chat', title: 'Messages', text: 'Direct messages, with people here, on the fediverse and on Bluesky, and chats of up to ten that may become a private group. Each person chooses who may write to them; anybody else waits as a request. Photos, voice notes, replies, reactions and mentions, and a timer that makes new messages vanish; no read receipts, nobody shown typing, and every message encrypted on the way and kept encrypted on the server.', wide: true },
  {
    icon: 'translate',
    title: 'Translation',
    text: 'Translate, under anything in another language, puts it in the reader’s own: by a translator your server runs itself, with no key and nothing sent away, or by DeepL too, if you choose, for what anybody may read. Messages never leave your server.',
    wide: true,
    chips: [
      'Posts',
      'Profiles',
      'Messages',
    ],
  },
  {
    icon: 'fingerprint',
    title: 'Authentication',
    text: 'Your own identity provider, for Anahita’s apps and anybody else’s.',
    wide: true,
    chips: [
      'OAuth 2.0',
      'OpenID Connect',
      'Passkeys (WebAuthn)',
      'Face ID, Touch ID, Windows Hello',
      'TOTP two-factor',
      'OTP by email',
    ],
  },
  { icon: 'flag', title: 'Moderation', text: 'Reports gathered into cases, with your own reasons and rules. Refuse or limit a whole server, federate only with those you choose, or refuse one account on another. Every action is kept in a log, and every decision can be appealed.', wide: true },
  { icon: 'download', title: 'Your data', text: 'Download a complete copy of your data at any time, and have your old posts deleted, keeping what you choose. Move between Anahita and other fediverse servers with your social graph: your followers, and who you follow, block and mute.', wide: true },
];

// "Built on a graph": what the graph does for each part of Anahita, from
// anahita-services' architecture.md, search.md and recommendations.md.
export const graph = [
  {
    title: 'Everything is a node',
    text: 'People, groups, events and posts are nodes in one graph, and every tie between them is an edge: who follows whom, who replied, what cites what, who is in a photo.',
  },
  {
    title: 'Search ranks by the graph',
    text: 'After the words, what counts is how useful the graph shows a post to be: its likes, saves, replies and citations, and its author’s followers. Old posts that are still useful rank as well as new ones.',
  },
  {
    title: 'Recommendations walk the graph',
    text: 'Followed by people you follow, cited, sharing your hashtags, in photos with you, hosted by your groups: written rules, no model, each recommendation with its reason.',
  },
  {
    title: 'One gate for who sees what',
    text: 'Feeds, search, notifications and recommendations all ask the graph the same question, so nothing shows anywhere that its reader may not see.',
  },
  {
    title: 'The open web joins in',
    text: 'A person or a post from another server becomes a node too, so following, blocking and feeds work the same for them.',
  },
];

export const audiences = [
  { title: 'Colleges and universities', text: 'Departments, faculty and adult education, in a place they run.' },
  { title: 'Research groups', text: 'Share work in progress, and keep what was learned.' },
  { title: 'Libraries', text: 'Events, reading groups and collections that stay findable.' },
  { title: 'Newsrooms', text: 'Publish to your readers and to the fediverse at once.' },
  { title: 'Non-profits', text: 'Reach your community without renting it from a centralised platform.' },
  { title: 'Neighbourhoods', text: 'Local businesses and community centres, each with a channel of its own.' },
  { title: 'Municipalities', text: 'Council news, public meetings and local services, for residents to follow.' },
  { title: 'Clubs and communities', text: 'Camera clubs, film societies and forums, around what their members share.' },
];

// "Start your own server": the ways to begin. `doc` is a page of Anahita
// Services' docs, linked once those are on the site; the Docs page until then.
export const start = [
  {
    icon: 'install',
    title: 'Try it first',
    text: 'Run the whole stack on your own computer with Docker, and see Anahita working before you commit.',
    action: 'Setting up',
    doc: 'setting-up',
  },
  {
    icon: 'manage',
    title: 'Go live',
    text: 'Deploy on Kubernetes, on your own servers or in any cloud, with guides to upgrading, backups and storage.',
    action: 'Operating',
    doc: 'operating',
  },
  {
    icon: 'smart_toy',
    title: 'Work with an agent',
    text: 'The docs are written for people and AI agents alike. Point your coding assistant at them, and set up and run your server together.',
    action: 'For agents',
    href: '/docs/#for-builders',
  },
];
