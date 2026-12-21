// The Products page: the server, and the apps. Facts are from the
// repositories' docs and plans; a planned app says only what is decided.

export const server = {
  name: 'Anahita Services',
  repo: 'anahita-services',
  text: 'The server: what you run, on your own machines or in your cloud. It holds everyone’s profiles and posts, keeps them safe, and speaks to other servers, on the fediverse and Bluesky.',
  facts: [
    'A collection of small services written in Go, each doing one thing, behind one gateway',
    'One open API, described in OpenAPI 3.1 made from the code',
    'Docker Compose on your own machine; Kubernetes when you go live, on any cloud',
    'MySQL, Valkey, RabbitMQ and any S3-compatible object storage',
    'Open source under the GNU AGPL-3.0; the definitions and the API reference for talking to it under Apache 2.0',
  ],
};

export const apps = [
  {
    name: 'Anahita Web',
    repo: 'anahita-web',
    icon: 'website',
    text: 'In a browser, on a computer or a phone. React and Material UI, in seven languages, under the MIT licence.',
    docs: '/docs/web/',
    github: 'https://github.com/anahitasocial/anahita-web',
  },
  {
    name: 'Anahita Mobile',
    repo: 'anahita-mobile',
    icon: 'phone',
    text: 'Anahita Web as an app for iPhone and Android, for every server. Planned.',
  },
  {
    name: 'Anahita CLI',
    repo: 'anahita-cli',
    icon: 'terminal',
    text: 'In a terminal: text only, a few kilobytes, for slow connections, SSH and screen readers. One program for Linux, macOS and Windows.',
  },
];
