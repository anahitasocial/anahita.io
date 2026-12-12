// Where something goes beyond this server, in the words anahita-services'
// docs open each page about a feature with, and its API reference says of
// each part (scripts/check_docs_federated.py there): the networks it
// reaches, or none for what stays here.

export const networkOrder = ['fediverse', 'bluesky'];

const openings = [
  ['On the fediverse and Bluesky', ['fediverse', 'bluesky']],
  ['On the fediverse; not on Bluesky', ['fediverse']],
  ['On Bluesky; not on the fediverse', ['bluesky']],
  ['Stays on this server', []],
];

// The words for these networks.
export function federatedWords(networks = []) {
  const shown = networkOrder.filter((network) => networks.includes(network));
  return openings.find(([, of]) => of.length === shown.length && of.every((network) => shown.includes(network)))[0] + '.';
}

// The networks a line names by its opening, or null for a line that is not
// one of them.
export function networksOf(line) {
  return openings.find(([words]) => line.startsWith(words))?.[1] ?? null;
}

// A page's opening line, when it says where the page's subject goes: taken
// out of the body, to be shown under the title with the networks' marks.
export function takeFederated(body) {
  const match = body.match(/^\s*([^\n]+)\n/);
  const networks = match ? networksOf(match[1].trim()) : null;
  if (networks === null) return { federated: null, body };
  return { federated: { networks, text: match[1].trim() }, body: body.slice(match[0].length) };
}
