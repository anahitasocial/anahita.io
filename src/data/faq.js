// The FAQ: each answer in Markdown, checked against anahita-services' docs
// (federation.md, architecture.md, search.md) and anahita-web's
// (configuration.md). `id` is the question's address on the page, and
// `diagram` names one drawn in src/components/diagrams/.

export const questions = [
  {
    id: 'fediverse',
    question: 'What is the fediverse?',
    answer: `Many independent social networks that talk to each other. Thousands of servers, running many kinds of software, speak one language, ActivityPub, so somebody on one can follow, reply to and like somebody on another, as email works between providers. No company owns it.`,
  },
  {
    id: 'instance',
    question: 'What is a server?',
    answer: `One server of the fediverse: one install of the software, at its own address, run by somebody for a community. Your Anahita server is Anahita Services, running on your own machines or in your cloud, at your domain. People reach it through the apps: Anahita Web today, Anahita Mobile and Anahita CLI to come. On the fediverse its members are known as \`@name@your-domain\`, once they turn federation on.`,
    diagram: 'server-and-apps',
  },
  {
    id: 'bluesky',
    question: 'What are the AT Protocol and Bluesky?',
    answer: `The AT Protocol is an open way for social apps to talk to each other. The apps built on it are called the ATmosphere, and Bluesky is the best known of them. Your posts there live in your own account, which you can take from one host to another. Anahita joins the ATmosphere the way an app does: people here can follow people on Bluesky, and anyone who connects the Bluesky account they already have can post there from Anahita.`,
  },
  {
    id: 'audience',
    question: 'Who is Anahita for?',
    answer: `Organisations moving off mainstream, centralised platforms, for digital sovereignty: a place of their own, under their own rules, with a voice on the open web. Colleges and universities give their departments, faculty and adult education a place they run. Research groups share work in progress, and keep what was learned. Libraries hold events and reading groups, with collections that stay findable. Newsrooms publish to their readers and to the fediverse at once. Non-profits reach their community without renting it from a centralised platform. And a neighbourhood brings its local businesses, its community centre and its library together, each with a channel of its own, and its neighbours following the places they use. Municipalities post council news, public meetings and local services for residents to follow, and clubs and communities, from camera clubs to film societies and forums, gather around what their members share. See [Why Anahita](/docs/services/why-anahita/).`,
  },
  {
    id: 'different',
    question: 'How is Anahita different from Mastodon, Pixelfed or NodeBB?',
    answer: `Mastodon, Pixelfed and NodeBB are ready-to-use social networks, each built to do one thing well. Anahita takes a different approach: it gives you the building blocks to create your own platform. You can shape and expand it by adding microservices as you need them, and scale from a single person to hundreds of thousands by adding machines, not starting over. Start with an [Anahita Recipe](/docs/#recipes), a server configured for a specific purpose, then build from there.

For a feature-by-feature comparison, see [Anahita, Mastodon, Pixelfed and NodeBB side by side](https://fedidb.com/software/compare?software=anahita,mastodon,pixelfed,nodebb) on FediDB.

Mastodon, Pixelfed and NodeBB are also excellent projects, sustained by dedicated volunteers and community members. If you use any of them, consider supporting the people behind it with a donation, your time, or your development skills.`,
  },
  {
    id: 'opt-in',
    question: 'Is federation on by default?',
    answer: `No. Nobody is on the fediverse until they turn it on for themselves, and only public posts ever leave: followers-only and members-only posts, and everything on a server kept to its members, stay at home. Bluesky is the same, for whoever connects their own account. What reaches another server cannot be called back, so it is always a choice. A group is on the fediverse only when its admins put it there, and only while it is public. An event goes out with its host, only while it is open to everybody, and where it is held stays on the server.`,
    diagram: 'federation',
  },
  {
    id: 'refusing',
    question: 'Can a server keep out another, or one account?',
    answer: `Yes, both. Super administrators can refuse a whole server, a domain and everything under it, on the fediverse or on Bluesky: nothing is taken from it, nothing is sent to it, and nobody on it can be looked up. They can limit one instead, so that its posts reach only those who follow its profiles, or federate only with the servers they choose. Administrators can refuse one profile from another server, for the whole server: it is kept out by what does not change, its address or its Bluesky DID, and what was here of it is removed. Both lists are in Server settings, under Federated, and a profile can also be refused from its own page or from a report about it. Each person can still block whoever they like, for themselves. See [Servers that are refused](/docs/services/federation/#servers-that-are-refused), [Servers that are limited](/docs/services/federation/#servers-that-are-limited), [Only chosen servers](/docs/services/federation/#only-chosen-servers) and [Profiles that are refused](/docs/services/federation/#profiles-that-are-refused).`,
  },
  {
    id: 'graph',
    question: 'What is the graph architecture?',
    answer: `Everything in Anahita is a node in one graph: people, groups, events and posts. What ties them together are edges: who follows whom, what was posted where, who replied to what. One service, \`graph-grpc-service\`, keeps the graph, and the others ask it. A person or a post from another server becomes a node too, so following, blocking and feeds work for them with nothing new. Each node has a UUID that never changes, which is what other servers know it by.`,
    diagram: 'graph',
  },
  {
    id: 'chronological',
    question: 'Why is the feed chronological?',
    answer: `Because a feed that ranks for you decides what you see, usually for somebody else's sake. Your feed shows what the people and groups you follow posted, newest first. A ranked feed exists only as a custom feed that people make for themselves, and is always called that. Search can put the most relevant first, and there an old post that is still useful counts as much as a new one; how fast the past fades is the operator's choice.`,
  },
  {
    id: 'tracking',
    question: 'Does Anahita track me?',
    answer: `No. There are no ads, no profile analytics, no share counts and no lists of who viewed what. Anahita Web loads no fonts or scripts from anybody else, and counts page views only if an operator turns that on, with Plausible, Umami or Matomo, each of which can be run on their own servers. This website has no cookies and no analytics.`,
  },
  {
    id: 'running',
    question: 'What does it take to run?',
    answer: `To try it, a computer with Docker: one command starts everything. To run it live, Kubernetes on any cloud or on your own machines, with MySQL, Valkey, RabbitMQ and S3-compatible object storage, each of which can be a managed service; and a domain of your own. The [docs](/docs/) go through it in order.`,
  },
  {
    id: 'who',
    question: 'Who makes it?',
    answer: `Anahita was founded by Rastin Mehr, its core architect, and is developed and maintained by [rmd studio](https://www.rmdstudio.com). It is free and open source. Its story goes back further than most of the fediverse: see its [history](/about/#history).`,
  },
  {
    id: 'licences',
    question: 'What are the licences?',
    answer: `Anahita Services is under the GNU AGPL-3.0: anyone may run, change and share it, and whoever runs a changed version for others offers those people its source. The definitions of the calls between its services are under the Apache 2.0 licence, so that anyone can build services of their own that talk to Anahita, in any language and under any licence. Anahita Web is under the MIT licence. The API reference is under the Apache 2.0 licence too, so that a client made from it may be under any licence. The documentation of every repository is under Creative Commons Attribution 4.0: it may be copied, translated and adapted, with credit to rmd studio, and the commands and code in it may be copied freely. This website's code is under the MIT licence, and its words and pictures under Creative Commons Attribution 4.0. The name Anahita and its logo are under neither: Anahita is a registered trademark of rmd studio in Canada, and the name and logo may not be used to present anything as Anahita's own. Everything is © rmd studio.`,
  },
  {
    id: 'translation',
    question: 'Browsers translate pages already. Why does Anahita translate?',
    answer: `Because a feed mixes languages. A browser translates the whole page, the app’s own words with it, and offers to only when most of the page is in another language: one post in German among many in English gets no offer. Anahita puts Translate under the one post, reply, profile or message that needs it.

It is private, too. Some browsers send the page to their maker’s servers to translate it, a chat with it. Anahita translates on your own server with Bergamot, Mozilla’s engine, and a message is never sent anywhere else, nor kept.

And it is made once: a post is translated once for everybody who reads it, and the mobile app and other apps on the API have it too, where there is no browser to translate. A server that would rather not runs no translator, and its people keep their browser’s.`,
  },
];
