// Anahita Services, one by one, from anahita-services' docs/architecture.md
// ("Services"). `doc` is the page of its docs that describes it; `optional`
// marks what a server may leave out, and `brings` what it is left out
// with, as the diagram at the top of the Services page says it; `icon` is named in
// src/app/products/services/page.jsx. `details` are what each does that is
// worth knowing, only what is built, each checked against the service's
// docs and code (2026-10-24; muting, moving and imports 2026-11-08). A new
// claim is checked the same way first.

export const groups = [
  {
    title: 'Signing in',
    services: [
      {
        name: 'auth-service',
        icon: 'fingerprint',
        text: 'Signing in and signing up, for Anahita’s own apps and anybody else’s.',
        doc: 'oauth',
        details: [
          ['OAuth 2.0 and OpenID Connect', 'a complete provider: discovery, keys, UserInfo, refresh tokens, introspection and revocation; PKCE for apps that hold no secret, client credentials for services.'],
          ['No tokens in the browser', 'a backend for frontend (BFF): Anahita Web holds only an HttpOnly, SameSite session cookie, and the tokens stay on the server, traded for the cookie on each request.'],
          ['Passkeys', 'WebAuthn, with Face ID, Touch ID, Windows Hello or a security key. A passkey is both factors.'],
          ['Two-factor', 'codes from any authenticator app, their secrets encrypted at rest.'],
          ['OTP by email', 'a one-time password by email: signing in without a password.'],
          ['Sealed sessions', 'what a session holds is sealed with AES-GCM, and a token with no expiry is refused.'],
          ['Signing keys', 'rotated every 90 days, and sealed with a key of your own or AWS KMS: reading the database is not enough to make a token.'],
          ['Who may join', 'invitations, applications to join, and the agreements a member accepts.'],
          ['When many come at once', 'throwaway email domains turned away, and the administrators’ own rules for domains and addresses; past a day’s number, or with no administrator about for a week, sign-ups wait for approval, answered many at once.'],
          ['Guarded', 'limits on guessing codes and passwords, and a one-time token on every form.'],
        ],
      },
    ],
  },
  {
    title: 'Profiles and the graph',
    services: [
      {
        name: 'actor-service',
        icon: 'badge',
        text: 'Every kind of profile, in one service.',
        details: [
          ['People', 'a profile at a username, made when somebody signs up.'],
          ['Groups', 'made by members, with admins and followers, and who may see each chosen as it is made; a group can host events.'],
          ['Events', 'a start and an end in their own time zone, how many may go, and where to join online; going or maybe, calling it off, and a calendar file. What is on, soonest first, for anybody each is open to.'],
          ['Channels', 'an organization or a project posting as itself: its admins write for it, and only they post on it; private as a group may be, hosting events, and reading a website’s feed if it has one.'],
          ['Every kind', 'a profile photo and a cover photo, followers, invitations, who may see and do what, and the same life from enabled to archived to deleted.'],
        ],
      },
      {
        name: 'socialgraph-service',
        icon: 'share',
        text: 'Who follows, blocks, mutes and subscribes to whom.',
        doc: 'permissions',
        details: [
          ['Follow requests', 'a profile can ask to approve its followers, and shows strangers only its name and picture.'],
          ['Invitations', 'up to 50 followers invited to a group or event at once; unanswered ones lapse after 30 days.'],
          ['Blocks that hold', 'a block ends follows both ways, and is sent on to the fediverse.'],
          ['Mutes', 'somebody’s posts, replies and, if you choose, notifications kept out of your sight, for a day, a week, a month or until unmuted; they are not told.'],
          ['Each person’s say', 'who may mention them, and who may tag them in photos, or approve each first.'],
          ['Group rules', 'a group or event with rules is followed only once each rule is agreed to.'],
        ],
      },
      {
        name: 'identity-image-service',
        icon: 'account',
        text: 'The avatars and covers of profiles and posts.',
        details: [
          ['Safe images', 'each upload is judged by its bytes, turned upright and encoded afresh; nothing is kept as it arrived.'],
          ['Addresses that stay', 'a public profile’s pictures keep one address, so other servers can link to them for good.'],
        ],
      },
      {
        name: 'graph-grpc-service',
        icon: 'schema',
        text: 'The graph every other service reads: profiles and posts are its nodes, and the ties between them its edges.',
        details: [
          ['One gate', 'feeds, search, notifications and recommendations all ask one check of who may see what.'],
          ['Identifiers for good', 'every node has a random UUID that never changes, used in every address other servers are given.'],
          ['Threads in one go', 'up to ten notes, each with words and photos, a GIF, a video or a sound, saved in order.'],
          ['What a server offers', 'one file says which kinds of profile and post a server offers; every profile has only those, and the rest is refused.'],
          ['Purges that finish', 'deleting a profile’s posts goes in batches it can resume, and keeps its handle from being taken.'],
        ],
      },
    ],
  },
  {
    title: 'Posts and media',
    services: [
      {
        name: 'text-service',
        icon: 'article',
        text: 'Notes, articles and topics.',
        doc: 'post-language',
        details: [
          ['Short posts', '500 characters, as on Mastodon and Threads, a link counted as 23, and 300, Bluesky’s own, for one that goes there; longer writing is a thread, an article or a topic.'],
          ['Drafts', 'articles and topics can be kept as drafts and published when ready.'],
          ['Embeds and citations', 'an address on a line of its own shows the post or a card for the page; the posts that cite or quote a post are listed under it as “Cited by”.'],
          ['Quotes by consent', 'authors choose who may quote them, and can take their post out of any quote.'],
          ['Who may reply', 'anyone, nobody, followers, people they follow or people mentioned; and replies can be hidden.'],
          ['Private saves', 'what somebody saves is seen by them alone: nothing is counted, and the author is never told.'],
          ['Content warnings', 'any post can carry one, given by its author or by the administrators, and it goes with the post to federated servers; each reader chooses, kind by kind, to show it, be warned or hide it.'],
          ['Made with AI', 'a mark for pictures and video made or changed by AI, chosen for the author when the file says so; shown under the post, not over it.'],
        ],
      },
      {
        name: 'photo-service',
        icon: 'photo',
        text: 'Photo posts.',
        doc: 'photos',
        optional: true,
        brings: 'Photo posts',
        details: [
          ['Up to twenty images', 'in one post, with one caption and one audience.'],
          ['Alt text', 'a description of up to 2,000 characters for each image.'],
          ['As mobiles take them', 'JPEG, PNG, WebP, HEIC and AVIF, kept as JPEG, or PNG where see-through.'],
          ['Nothing hidden in the file', 'each image is encoded afresh at six sizes, never enlarged, so only the picture and its colours are kept.'],
          ['True colours', 'the colour profile goes with every size, so a photo keeps the colours its mobile, tablet or digital camera gave it, Display P3 or Adobe RGB.'],
          ['Camera details', 'the camera, lens, focal length, aperture, shutter, ISO, flash and when, read from each photo’s EXIF data and shown under it, for those who choose to; never where it was taken.'],
          ['Downloads by consent', 'full size only if the author allows it, and never counted.'],
        ],
      },
      {
        name: 'video-service',
        icon: 'video',
        text: 'Video and audio posts. A worker makes each ready for every screen.',
        doc: 'videos',
        optional: true,
        brings: 'Videos and sound',
        details: [
          ['Straight to storage', 'the browser sends a video in parts directly to object storage.'],
          ['Several sizes', 'MP4 at 1080, 720 and 360 by default, up to 4K, with a poster frame.'],
          ['Nothing hidden in the file', 'every file shown is encoded afresh, and the original is deleted.'],
          ['GIFs as loops', 'animated GIFs become silent looping videos, a fraction of the size.'],
          ['Sounds', 'MP3, M4A, Ogg, Opus, WAV or FLAC, up to an hour, posted as a sound with its cover; or recorded in the page, where the server allows it. Brought to an even loudness, with a cover chosen as it is posted, or the author’s photo.'],
          ['Sounds elsewhere', 'Mastodon plays the sound itself, its cover beside it; Bluesky, which takes no sound, plays it as a video, its cover still.'],
          ['Videos from elsewhere', 'a video from another server is copied here the first time it is played, and plays from this server.'],
          ['Checked on every play', 'each play checks again that the viewer may see the post.'],
        ],
      },
      {
        name: 'hashtag-service',
        icon: 'tag',
        text: 'Hashtags.',
        doc: 'hashtags',
        details: [
          ['Any language', 'letters of any script, digits and emoji, whatever their case.'],
          ['Fair trending', 'each profile counts once, only public posts count, and the window is the operator’s.'],
          ['Suggestions while writing', 'offered as you type, or from the title (“open science” finds #OpenScience).'],
          ['From elsewhere too', 'a hashtag in a post from another server leads to this server’s own page for it.'],
        ],
      },
      {
        name: 'location-service',
        icon: 'place',
        text: 'The locations posts are tagged with, and finding them on a map.',
        details: [
          ['Open maps', 'addresses found with OpenStreetMap’s Photon and Nominatim, which can be run yourself.'],
          ['The operator decides', 'who may add a location: administrators, anyone signed in, or super administrators.'],
          ['Understood elsewhere', 'up to five per post, sent to other servers in the form Pixelfed reads.'],
          ['Nearby and trending', 'locations within a distance of a point, and those used most lately.'],
        ],
      },
      {
        name: 'like-service',
        icon: 'like',
        text: 'Likes.',
        details: [
          ['With permissions', 'each profile chooses who may like what it posts: followers by default.'],
          ['Lists that respect privacy', 'who liked a post shows only the people its reader may see.'],
          ['Across networks', 'likes cross to and from other servers.'],
        ],
      },
    ],
  },
  {
    title: 'Feeds, search and notifications',
    services: [
      {
        name: 'feed-service',
        icon: 'feed',
        text: 'The chronological feed, reposts, and the custom feeds people make.',
        doc: 'feeds',
        details: [
          ['Chronological first', 'the first tab is always who you follow, newest first, and it cannot be removed.'],
          ['Custom feeds', 'made from sources, hashtags, keywords, locations and an area, matching any of them or all; narrowed by language and kind of post.'],
          ['Near me', 'posts within 1 to 500 km, with the reader’s position never kept.'],
          ['Never wider', 'a shared feed shows each reader only what they could already see.'],
          ['Share, copy, pin', 'feeds can be shared, found, copied and kept on the home page.'],
          ['Every feed to browse', 'the Feeds page lists every feed a reader may see, newest first and never ranked.'],
          ['This server’s timeline', 'a feed of everyone, posted on this server, needs nothing else; shared, it is its public timeline.'],
          ['Readable addresses', 'a feed is at /feeds/12-arts-design, its name after its number.'],
          ['Threads in lists', 'a post its writer went on under shows the next note and how many there are.'],
        ],
      },
      {
        name: 'search-service',
        icon: 'search',
        text: 'Search for people, groups, events, posts and shared feeds; the most relevant first, or the newest.',
        doc: 'search',
        details: [
          ['Old and useful', 'how fast interest fades is the operator’s to set: a year by default, or never.'],
          ['Each person’s weights', 'six signals each person can turn down or up, kept wherever they sign in.'],
          ['Any script', '“Montréal” and “東京” are found as typed.'],
        ],
      },
      {
        name: 'recommendation-service',
        icon: 'explore',
        text: 'Recommendations of who to follow.',
        doc: 'recommendations',
        optional: true,
        brings: 'Who to follow',
        details: [
          ['Reasons, not a model', 'worked out from the graph by written rules, and shown with their reasons.'],
          ['In each person’s hands', 'weights for each reason, “Not interested”, and not being suggested at all.'],
          ['Replaceable', 'leave it out, or run another service that answers the same way.'],
        ],
      },
      {
        name: 'notification-service',
        icon: 'notifications',
        text: 'Notifications in the app.',
        doc: 'notifications',
        details: [
          ['Never emailed', 'notifications stay in the app; a test fails if a service starts sending mail.'],
          ['Gone with their cause', 'a deleted post or a like taken back takes its notification with it.'],
          ['Grouped', '“Worf and 2 others liked your post”.'],
          ['Act in place', 'accept a follow request, approve a tag or follow back, right from the notification.'],
        ],
      },
    ],
  },
  {
    title: 'The open social web',
    services: [
      {
        name: 'activitypub-service',
        icon: 'fediverse',
        text: 'Joins this server to the fediverse, for the people who choose to be found there.',
        doc: 'federation',
        optional: true,
        brings: 'The fediverse',
        details: [
          ['Both ways', 'follows, notes, photos, videos, articles, replies, likes and reposts, with Mastodon, Pixelfed, GoToSocial and others.'],
          ['Asked, not followed', 'somebody who approves their followers is asked, and the request waits for their yes, as on Mastodon; their profile is read again when it is opened and an hour old, so a change there shows here.'],
          ['Signed and checked', 'each person has their own signing keys, RSA and ML-DSA-44 (post-quantum), kept encrypted; every message in is checked against its sender, whichever kind of HTTP signature it carries.'],
          ['Delivered', 'sending is retried for two days, and what goes missing is found and sent again.'],
          ['Refusing servers', 'super administrators can refuse a domain and everything under it, on the fediverse and on Bluesky, one by one or from a list shared as Mastodon’s CSV.'],
          ['Camera details', 'EXIF data sent with each photo and read from others, as Pixelfed and Vernissage send it, only while its author shares it.'],
          ['Refusing accounts', 'administrators can refuse one account from another server for the whole server; what was here of it is removed, and nothing more is taken from it or sent to it.'],
          ['Moving', 'somebody followed from here who moves is followed at their new account; a person here moves in from another account, or away after proving who they are, their followers going with them and the old profile pointing the way, as on Mastodon.'],
          ['From their own server', 'a page on Mastodon or Pixelfed sends somebody from here to follow or answer it here; a visitor from another server is sent to their own to follow a profile or answer a post here.'],
        ],
      },
      {
        name: 'atproto-service',
        icon: 'bluesky',
        text: 'Bluesky: following profiles there, and posting there for whoever connects their own Bluesky account.',
        doc: 'federation',
        optional: true,
        brings: 'Bluesky and the Atmosphere',
        details: [
          ['For everyone', 'anybody can follow Bluesky profiles from here, without a Bluesky account.'],
          ['Post as yourself', 'connect your Bluesky account to post, reply, like, repost and follow there.'],
          ['Password never kept', 'the app password is traded once for a token, which is kept encrypted.'],
          ['Refused by DID', 'a Bluesky account the server refuses is heard no more and removed, by what does not change, whatever its handle becomes.'],
          ['Bring your follows', 'follow here the people you already follow on Bluesky.'],
          ['Videos as videos', 'videos and sounds up to ten minutes go as Bluesky’s own videos, through its video service.'],
        ],
      },
      {
        name: 'syndication-service',
        icon: 'rss',
        text: 'A channel’s website feed: a blog or a site, posted on the channel as it publishes. A worker reads every feed and posts what is new.',
        doc: 'channels',
        optional: true,
        brings: 'Channels’ feeds',
        details: [
          ['Any feed', 'RSS, Atom or JSON Feed, from WordPress, a static site or a podcast; followed here and from the fediverse.'],
          ['Proven domains', 'a DNS record or a file on the site, checked again every day.'],
          ['Polite', 'feeds are read every 30 minutes, or at once through WebSub, and less often when they fail.'],
          ['In its settings', 'connected and disconnected by the channel’s admins, one feed a channel; what it brought stays.'],
        ],
      },
      {
        name: 'link-preview-service',
        icon: 'link',
        text: 'The card under a note that links to a page: its title and picture.',
        doc: 'link-previews',
        optional: true,
        brings: 'Cards for links',
        details: [
          ['Safe fetching', 'web addresses only; private and internal addresses are refused, and every redirect is checked again.'],
          ['Private reading', 'the picture is served from this server, so reading a note tells the linked site nothing.'],
          ['Cards that last', 'the card is kept with the note, and reads the same if the page changes or goes.'],
        ],
      },
    ],
  },
  {
    title: 'Safety and your data',
    services: [
      {
        name: 'abuse-report-service',
        icon: 'flag',
        text: 'Reports of people and posts, and the cases administrators decide.',
        doc: 'abuse-reports',
        details: [
          ['Cases, not piles', 'everyone who reports the same thing joins one case.'],
          ['Your own reasons', 'the list of reasons can be replaced with your own, in your languages.'],
          ['Rules', 'a report can name the server’s, a group’s or an event’s rule; group administrators see those without the reporters’ names.'],
          ['Reporters protected', 'the person reported is never told who reported them.'],
          ['Acted on from the case', 'a spammer here removed at once, or an account from another server refused for the whole server, and the case closes.'],
        ],
      },
      {
        name: 'import-export-service',
        icon: 'download',
        text: 'A copy of your own data to download, and your social graph brought in from elsewhere, each done by a worker.',
        doc: 'data-export',
        optional: true,
        brings: 'Downloads and imports',
        details: [
          ['Everything', 'every post, private ones too, full-size photos and videos, follows, followers, blocks, mutes, likes and saves.'],
          ['Readable anywhere', 'a web page in the archive works with no connection and no scripts.'],
          ['Portable', 'ActivityStreams files that other fediverse software reads, and Mastodon’s own lists, which Mastodon, Misskey and GoToSocial import.'],
          ['Asked for in person', 'each copy needs a fresh proof of who you are, and is kept for 7 days.'],
          ['Your social graph, brought in', 'who you follow, block and mute, and what you saved, from another Anahita’s download or a file from Mastodon or Misskey; looked at first, then done a line a second, as you would by hand.'],
        ],
      },
      {
        name: 'account-sweeper',
        icon: 'sweep',
        text: 'Upkeep by the clock.',
        doc: 'account-lifecycle',
        details: [
          ['Grace, then gone', 'a deleted profile is purged when its 30 days of grace are over.'],
          ['Resumable', 'a purge that was interrupted carries on where it stopped.'],
          ['Events', 'a reminder the day before, and archived 30 days after.'],
          ['Tidying', 'photos uploaded but never posted, and invitations nobody answered, are removed.'],
          ['Files nothing names', 'a nightly sweep removes stored files that no post or profile refers to, a dry run until it is switched on.'],
        ],
      },
    ],
  },
  {
    title: 'Storage, mail and upkeep',
    services: [
      {
        name: 'file-grpc-service',
        icon: 'folder',
        text: 'Files, on any S3-compatible object storage.',
        doc: 'configuration',
        details: [
          ['Any store', 'AWS, Garage or any other S3-compatible store, with a test to check a new one.'],
          ['Judged by its bytes', 'what a file says it is counts for nothing: an HTML file named photo.png is refused.'],
          ['Private by default', 'the store stays private, and every link to a file is signed and short-lived.'],
        ],
      },
      {
        name: 'mail-grpc-service',
        icon: 'mail',
        text: 'Email, over SMTP.',
        doc: 'configuration',
        details: [
          ['Any provider', 'any SMTP server or relay, with TLS.'],
          ['Account mail only', 'signing in and account messages; nothing else is ever mailed.'],
          ['Safe while developing', 'in development, every message goes to the developer instead.'],
        ],
      },
      {
        name: 'web-shell',
        icon: 'web',
        text: 'Serves Anahita Web, with each page’s own title and picture, so a shared link shows as itself.',
        doc: 'web-shell',
        optional: true,
        brings: 'The web app, and links shared',
        details: [
          ['The same for all', 'crawlers and people are sent the same page; nobody is told apart.'],
          ['Public only', 'a page is described only if its post and profile are public.'],
          ['Handles on your domain', 'the fediverse finds @name@your-domain at the main address.'],
          ['Search engines', 'each profile chooses whether search engines may index it and its posts; nothing is hidden.'],
          ['RSS feeds', 'a profile’s, a hashtag’s, a location’s and a shared feed’s newest public posts, at their address and .rss; nothing counted.'],
        ],
      },
      {
        name: 'migration-job',
        icon: 'upgrade',
        text: 'Brings the database up to date at each upgrade.',
        details: [
          ['Three paths', 'a fresh database, an upgrade in place from the PHP Anahita, or the newest changes.'],
          ['Proven the same', 'a test compares a fresh database and an upgraded one, column by column.'],
        ],
      },
    ],
  },
];

export const backing = [
  { name: 'MySQL', icon: 'database', text: 'Everything that is kept.' },
  { name: 'Valkey', icon: 'memory', text: 'Sessions and rate limits.' },
  { name: 'RabbitMQ', icon: 'events', text: 'Events between the services.' },
  { name: 'Object storage', icon: 'files', text: 'Photos, videos and files, on any S3-compatible store: Garage on your own machine, your own or your cloud’s live.' },
];
