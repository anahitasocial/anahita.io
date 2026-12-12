import HubOutlined from '@mui/icons-material/HubOutlined';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { BlueskyMark } from './diagrams/marks';
import { federatedWords, networkOrder } from '../lib/networks';

// Where something goes beyond this server: the fediverse's mark, Bluesky's,
// both, or none for what stays here. The same words as the docs and the API
// reference open with (anahita-services' scripts/check_docs_federated.py),
// so that a reader knows at once, wherever they read.

export const networkNames = {
  fediverse: 'On the fediverse',
  bluesky: 'On Bluesky',
};

const marks = { fediverse: HubOutlined, bluesky: BlueskyMark };

// The networks' marks keep black or white, as Bluesky's guidelines ask and
// as the diagrams have them.
const tone = { color: 'common.black', '.dark &': { color: 'common.white' } };

// The marks alone, each named for a screen reader and on hover.
export default function NetworkMarks({ networks = [], size = 18, sx }) {
  const shown = networkOrder.filter((network) => networks.includes(network));
  if (shown.length === 0) return null;
  return (
    <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, verticalAlign: 'middle', ...sx }}>
      {shown.map((network) => {
        const Mark = marks[network];
        return (
          <Box key={network} component="span" title={networkNames[network]} sx={{ display: 'inline-flex' }}>
            <Mark role="img" aria-label={networkNames[network]} sx={{ fontSize: size, ...tone }} />
          </Box>
        );
      })}
    </Box>
  );
}

// A line under a title: the marks, then the words. Nothing shows for a
// page that does not say.
export function FederatedLine({ networks, text, sx }) {
  if (!networks) return null;
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ...sx }}>
      <NetworkMarks networks={networks} />
      <Typography variant="body2" color="text.secondary">
        {text || federatedWords(networks)}
      </Typography>
    </Box>
  );
}

// What the marks mean, once, at the top of a page that uses them.
export function NetworkLegend({ sx }) {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 3, rowGap: 1, ...sx }}>
      {networkOrder.map((network) => (
        <Box key={network} sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
          <NetworkMarks networks={[network]} />
          <Typography variant="body2" color="text.secondary">
            {networkNames[network]}
          </Typography>
        </Box>
      ))}
      <Typography variant="body2" color="text.secondary">
        No mark: stays on this server
      </Typography>
    </Box>
  );
}
