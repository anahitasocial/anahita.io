<img src="docs/images/home.svg" alt="A home" width="120" align="right">
<img src="docs/images/anahita-logo.svg" alt="Anahita" width="33%">

# anahita.io

The website of Anahita, at <https://www.anahita.io>: what Anahita is, who it
is for, and how to run it. A static site built with Next.js and Material UI,
in place of the old PHP application.

- Website: <https://www.anahita.io>
- Founder & Core Architect: Rastin Mehr
- Maintained and developed by rmd studio, <https://www.rmdstudio.com>
- Commercial inquiries: <https://www.rmdstudio.com/contact>

## Status

Being built. The plan and its progress are in
[`docs/plans/website.md`](docs/plans/website.md).

## Anahita

A federated social networking platform & framework that connects to the
fediverse and Bluesky. Anahita is bilingual, fluent in both ActivityPub and the
AT Protocol, and delivers a seamless social networking experience across both
networks, with consent built in: each person chooses whether their profile
federates. Its architecture is a graph of nodes and edges, implemented as Go
microservices for building social networks of every kind, with recipes to get
you started.

| Repository | What it is |
| --- | --- |
| [anahita-services](https://github.com/anahitasocial/anahita-services) | The Go services and the API |
| [anahita-web](https://github.com/anahitasocial/anahita-web) | The web app: React with Material UI |
| anahita.io | This website |

## Running it

Running it locally needs Node.js 22 and Yarn:

```sh
yarn install
yarn dev
```

The site is then at <http://localhost:4000>. Anahita Services' docs and API
reference are fetched from GitHub. To read a local checkout instead, while
changing them, give its folder as `DOCS_SERVICES_PATH`; `yarn dev:services`
does it for a checkout beside this one, at `../anahita-services`:

```sh
DOCS_SERVICES_PATH=../anahita-services yarn dev
```

`yarn build` makes the static site in `out/`, which is not committed; GitHub
Actions builds and publishes it to GitHub Pages on every push to `main`.

## Releases and the feed

`/feed.xml` carries the blog's posts and the release days together, newest
first; the Anahita channel on banu.io reads it and posts each entry once.
A release day is every Birth release of Anahita Services and Anahita Web
made that day, read from their `CHANGELOG.md` by their headings
(`## v1.4.0 Birth, 2026-11-18`; `src/lib/releases.js`), each with a page at
`/releases/<date>/` and listed at `/releases/`. A day goes into the feed
only once it is over in Vancouver, so the nightly build adds the day
before: a channel never edits a post, and a day posted early would leave
out a release made later that day. Days before 2026-11-18
(`RELEASES_SINCE`) are on `/releases/` but not in the feed.
`RELEASES_TODAY=2026-11-19 yarn build` builds the site as on another day.

## Security

To report a vulnerability, see [SECURITY.md](SECURITY.md). Please don't open
a public issue.

## Licences

1. **Code:** the templates, styles and scripts are under the MIT License
   ([`LICENSE`](LICENSE)).
2. **Words and pictures:** the pages, their writing, screenshots and
   illustrations are under Creative Commons Attribution 4.0
   ([`LICENSE-CONTENT`](LICENSE-CONTENT)).
3. **The name and the logo** are licensed under neither. Anahita is a
   registered trademark of Rastin Mehr Design Studio Inc. (rmd studio) in
   Canada. "Anahita", its logo and rmd studio's marks may not be used to
   present a copy of this site, or anything else, as Anahita's own.

Copyright © 2008–2026 Rastin Mehr Design Studio Inc. (rmd studio).
