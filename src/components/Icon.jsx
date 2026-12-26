import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined';
import ApiOutlined from '@mui/icons-material/ApiOutlined';
import ArticleOutlined from '@mui/icons-material/ArticleOutlined';
import BookmarkBorderOutlined from '@mui/icons-material/BookmarkBorderOutlined';
import BrushOutlined from '@mui/icons-material/BrushOutlined';
import BuildOutlined from '@mui/icons-material/BuildOutlined';
import BusinessCenterOutlined from '@mui/icons-material/BusinessCenterOutlined';
import CodeOutlined from '@mui/icons-material/CodeOutlined';
import ChatBubbleOutlineOutlined from '@mui/icons-material/ChatBubbleOutlineOutlined';
import CollectionsBookmarkOutlined from '@mui/icons-material/CollectionsBookmarkOutlined';
import CoffeeOutlined from '@mui/icons-material/CoffeeOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import DnsOutlined from '@mui/icons-material/DnsOutlined';
import DownloadOutlined from '@mui/icons-material/DownloadOutlined';
import DriveFileMoveOutlined from '@mui/icons-material/DriveFileMoveOutlined';
import DynamicFeedOutlined from '@mui/icons-material/DynamicFeedOutlined';
import EventOutlined from '@mui/icons-material/EventOutlined';
import ExploreOutlined from '@mui/icons-material/ExploreOutlined';
import FavoriteBorderOutlined from '@mui/icons-material/FavoriteBorderOutlined';
import FingerprintOutlined from '@mui/icons-material/FingerprintOutlined';
import FlagOutlined from '@mui/icons-material/FlagOutlined';
import ForumOutlined from '@mui/icons-material/ForumOutlined';
import GitHub from '@mui/icons-material/GitHub';
import GroupsOutlined from '@mui/icons-material/GroupsOutlined';
import InstallDesktopOutlined from '@mui/icons-material/InstallDesktopOutlined';
import LanguageOutlined from '@mui/icons-material/LanguageOutlined';
import LocalOfferOutlined from '@mui/icons-material/LocalOfferOutlined';
import ManageHistoryOutlined from '@mui/icons-material/ManageHistoryOutlined';
import NotificationsOutlined from '@mui/icons-material/NotificationsOutlined';
import PersonOutlined from '@mui/icons-material/PersonOutlined';
import PhoneIphoneOutlined from '@mui/icons-material/PhoneIphoneOutlined';
import PhotoOutlined from '@mui/icons-material/PhotoOutlined';
import PlaceOutlined from '@mui/icons-material/PlaceOutlined';
import PlayCircleOutlined from '@mui/icons-material/PlayCircleOutlined';
import PublicOutlined from '@mui/icons-material/PublicOutlined';
import QueryStatsOutlined from '@mui/icons-material/QueryStatsOutlined';
import RamenDiningOutlined from '@mui/icons-material/RamenDiningOutlined';
import RssFeedOutlined from '@mui/icons-material/RssFeedOutlined';
import ScheduleOutlined from '@mui/icons-material/ScheduleOutlined';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import SettingsOutlined from '@mui/icons-material/SettingsOutlined';
import SmartToyOutlined from '@mui/icons-material/SmartToyOutlined';
import StorefrontOutlined from '@mui/icons-material/StorefrontOutlined';
import TagOutlined from '@mui/icons-material/TagOutlined';
import TerminalOutlined from '@mui/icons-material/TerminalOutlined';
import TheatersOutlined from '@mui/icons-material/TheatersOutlined';
import TranslateOutlined from '@mui/icons-material/TranslateOutlined';
import TuneOutlined from '@mui/icons-material/TuneOutlined';
import VideocamOutlined from '@mui/icons-material/VideocamOutlined';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import VolunteerActivismOutlined from '@mui/icons-material/VolunteerActivismOutlined';
import TravelExploreOutlined from '@mui/icons-material/TravelExploreOutlined';
import WebOutlined from '@mui/icons-material/WebOutlined';

// The icons the site's words name in src/data/, so the data stays plain.
const icons = {
  account_tree: AccountTreeOutlined,
  api: ApiOutlined,
  article: ArticleOutlined,
  bookmark: BookmarkBorderOutlined,
  brush: BrushOutlined,
  build: BuildOutlined,
  business: BusinessCenterOutlined,
  chat: ChatBubbleOutlineOutlined,
  code: CodeOutlined,
  collection: CollectionsBookmarkOutlined,
  coffee: CoffeeOutlined,
  description: DescriptionOutlined,
  dns: DnsOutlined,
  download: DownloadOutlined,
  event: EventOutlined,
  explore: ExploreOutlined,
  // Explore, as the web app's menu draws it.
  travel_explore: TravelExploreOutlined,
  favorite: FavoriteBorderOutlined,
  feed: DynamicFeedOutlined,
  fingerprint: FingerprintOutlined,
  flag: FlagOutlined,
  forum: ForumOutlined,
  github: GitHub,
  groups: GroupsOutlined,
  install: InstallDesktopOutlined,
  label: LocalOfferOutlined,
  manage: ManageHistoryOutlined,
  move: DriveFileMoveOutlined,
  notifications: NotificationsOutlined,
  person: PersonOutlined,
  phone: PhoneIphoneOutlined,
  photo: PhotoOutlined,
  place: PlaceOutlined,
  play: PlayCircleOutlined,
  public: PublicOutlined,
  query_stats: QueryStatsOutlined,
  recipes: RamenDiningOutlined,
  rss: RssFeedOutlined,
  schedule: ScheduleOutlined,
  search: SearchOutlined,
  settings: SettingsOutlined,
  smart_toy: SmartToyOutlined,
  storefront: StorefrontOutlined,
  tag: TagOutlined,
  terminal: TerminalOutlined,
  theatre: TheatersOutlined,
  translate: TranslateOutlined,
  tune: TuneOutlined,
  video: VideocamOutlined,
  visibility: VisibilityOutlined,
  web: WebOutlined,
  volunteer: VolunteerActivismOutlined,
  website: LanguageOutlined,
};

export default function Icon({ name, sx }) {
  const Component = icons[name];
  return <Component color="primary" sx={sx} />;
}
