import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import MuiLink from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import HubOutlined from '@mui/icons-material/HubOutlined';
import BlueskyIcon from './BlueskyIcon';
import Link from './Link';
import { footer, site } from '../data/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <Box component="footer" sx={{ borderTop: 1, borderColor: 'divider', mt: 12, py: 4 }}>
      <Container
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: 2,
          justifyContent: 'space-between',
        }}
      >
        <Box
          component="nav"
          aria-label="Footer"
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            flexWrap: { sm: 'wrap' },
            alignItems: { xs: 'flex-start', sm: 'center' },
            columnGap: 3,
            rowGap: { xs: 2, sm: 1 },
          }}
        >
          {/* On a mobile, one link to a line, on the left, as the list grows;
              from a tablet up, one row. The copyright goes under it until
              there is room beside it, on a desktop. */}
          {footer.map(({ label, href }) => (
            <MuiLink
              key={label}
              component={href.startsWith('/') ? Link : 'a'}
              href={href}
              variant="body2"
              color="text.secondary"
              underline="hover"
            >
              {label}
            </MuiLink>
          ))}
          {/* Anahita's own profiles to follow: @anahita@banu.io on the fediverse
              (rel="me", so fediverse servers can verify the link), @anahita.io on Bluesky.
              Side by side, after the links. */}
          <Box sx={{ display: 'flex', alignItems: 'center', ml: -1 }}>
            <IconButton
              href={site.fediverse}
              rel="me"
              aria-label="Anahita on the fediverse, @anahita@banu.io"
              title="@anahita@banu.io"
              size="small"
              sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
            >
              <HubOutlined fontSize="small" />
            </IconButton>
            <IconButton
              href={site.bluesky}
              aria-label="Anahita on Bluesky"
              title="Anahita on Bluesky"
              size="small"
              sx={{ color: 'text.secondary', '&:hover': { color: '#1185FE' } }}
            >
              <BlueskyIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>
        <Box sx={{ textAlign: { md: 'right' } }}>
          <Typography variant="body2" color="text.secondary">
            © 2008–{year} rmd studio. No cookies, no tracking.
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Anahita is a registered trademark of rmd studio in Canada.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
