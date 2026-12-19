import Button from '@mui/material/Button';
import PageHeader from '../../components/PageHeader';

// The Servers page's old address, /instances/, until 2026-12-19: "server" is
// the word, never "instance" (AGENTS.md). It has moved for good. A static
// page cannot answer with a 301, so it does what one does: a canonical link
// for search engines, an instant refresh for browsers, and a link for anybody
// whose browser does neither (as src/data/moved.js's pages). The sitemap
// names /servers/ alone.
const to = '/servers/';

export const metadata = {
  title: 'Servers',
  description: 'This page has moved permanently to /servers/.',
  alternates: { canonical: to },
  robots: { index: false, follow: true },
};

export default function Moved() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <PageHeader title="Servers" subtitle="This page has moved permanently, to www.anahita.io/servers/.">
        <Button href={to} variant="contained" sx={{ mt: 4 }}>
          Go to Servers
        </Button>
      </PageHeader>
    </>
  );
}
