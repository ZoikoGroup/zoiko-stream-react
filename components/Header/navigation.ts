import {
  Accessibility,
  Activity,
  AppWindow,
  BadgeCheck,
  Blocks,
  BookOpen,
  Box,
  Braces,
  Briefcase,
  CalendarCheck,
  CalendarDays,
  CalendarPlus,
  Captions,
  ChartColumn,
  CirclePlay,
  Clapperboard,
  Code,
  Compass,
  FilePlay,
  Fingerprint,
  Flower2,
  Globe,
  GraduationCap,
  Handshake,
  Headset,
  Heart,
  History,
  Church,
  Info,
  KeyRound,
  Landmark,
  Languages,
  Layers,
  Library,
  LifeBuoy,
  ListChecks,
  Lock,
  Mail,
  MessageCircle,
  MonitorPlay,
  Network,
  Newspaper,
  Package,
  Presentation,
  Radio,
  Rocket,
  ShieldCheck,
  Terminal,
  Ticket,
  Trophy,
  Tv,
  Upload,
  Users,
  Video,
  Webhook,
  type LucideIcon,
} from 'lucide-react';
import { Building2, Megaphone, Tags } from './figma-icons';

export const SIGN_IN_URL = 'https://get.zoikostream.com/login';

export type Accent = 'teal' | 'violet' | 'pink';

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  /** Call-to-action entries are set in bold in the design. */
  bold?: boolean;
};

export type NavColumn = {
  title: string;
  accent: Accent;
  items: NavItem[];
};

export type PromoCard = {
  /** 'fade': photo dissolves into the card, 'split': photo above text, 'banner': wide, text on the left. */
  layout: 'fade' | 'split' | 'banner';
  image: string;
  title: string;
  description?: string;
  cta: string;
  href: string;
};

export type MainMenu = {
  name: string;
  href: string;
  columns: NavColumn[];
  card: PromoCard;
};

export type UtilityMenu = {
  name: string;
  href: string;
  accent: Accent;
  image: string;
  /** Places the panel relative to its trigger. */
  panelClassName: string;
  items: NavItem[];
};

export const MAIN_MENUS: MainMenu[] = [
  {
    name: 'Platform',
    href: '/platform',
    columns: [
      {
        title: 'Video services',
        accent: 'teal',
        items: [
          { title: 'Platform Overview', href: '/platform-overview', icon: Layers },
          { title: 'Live Streaming', href: '/live-streaming', icon: Radio },
          { title: 'Video on Demand', href: '/platform-video-on-demand', icon: CirclePlay },
          { title: 'Real-Time Contribution', href: '/real-time-contribution', icon: Upload },
        ],
      },
      {
        title: 'Production',
        accent: 'violet',
        items: [
          { title: 'Enterprise Broadcasting', href: '/platform-enterprise-broadcasting', icon: Tv },
          { title: 'Stream Monitoring', href: '/platform-stream-monitoring', icon: Activity },
          { title: 'Recording & Replay', href: '/platform-recording-replay', icon: History },
          { title: 'Captions & Translation', href: '/platform-captions-and-translation', icon: Captions },
        ],
      },
      {
        title: 'Delivery & insights',
        accent: 'pink',
        items: [
          { title: 'Secure Playback', href: '/platform-secure-playback', icon: ShieldCheck },
          { title: 'Access Control', href: '/platform-access-control', icon: KeyRound },
          { title: 'Video Analytics', href: '/platform-video-analytics', icon: ChartColumn },
        ],
      },
    ],
    card: {
      layout: 'fade',
      image: '/images/dropdowns/platform-speaker.webp',
      title: 'Build, broadcast, and deliver video at scale',
      cta: 'Platform Overview',
      href: '/platform-overview',
    },
  },
  {
    name: 'Solutions',
    href: '/solutions',
    columns: [
      {
        title: 'By objective',
        accent: 'teal',
        items: [
          { title: 'Solutions Overview', href: '/solutions-overview', icon: Compass },
          { title: 'Build Video into a Product', href: '/build-video-into-product', icon: Blocks },
          { title: 'Broadcast Globally', href: '/Broadcast-globally', icon: Globe },
          { title: 'Secure Enterprise Video', href: '/secure-enterprise-video', icon: Lock },
        ],
      },
      {
        title: 'By team',
        accent: 'violet',
        items: [
          { title: 'Product Teams', href: '/solutions-developer-product-teams', icon: Box },
          { title: 'Enterprise Teams', href: '/solutions-enterprise', icon: Building2 },
          { title: 'Media & Communications', href: '/solutions-media-communication', icon: Megaphone },
          { title: 'Education', href: '/solutions-education', icon: GraduationCap },
        ],
      },
      {
        title: 'Specialized workflows',
        accent: 'pink',
        items: [
          { title: 'Multilingual Video', href: '/accessible-multilingual', icon: Languages },
          { title: 'Enterprise Media Operations', href: '/enterprise-media', icon: Clapperboard },
          { title: 'Managed Live Events', href: '/managed-live-events', icon: CalendarCheck },
        ],
      },
    ],
    card: {
      layout: 'fade',
      image: '/images/dropdowns/solutions-broadcast.webp',
      title: 'Broadcast globally',
      description: 'Choose a business objective, or go straight to the page for your team.',
      cta: 'Solutions Overview',
      href: '/solutions-overview',
    },
  },
  {
    name: 'Live Events',
    href: '/live-events-overview',
    columns: [
      {
        title: 'Personal & community',
        accent: 'teal',
        items: [
          { title: 'Memorials', href: '/memorials', icon: Flower2 },
          { title: 'Worship', href: '/workship-detailed', icon: Church },
          { title: 'Weddings & Celebrations', href: '/wedding-celebration', icon: Heart },
          { title: 'Graduations', href: '/graduation-detailed', icon: GraduationCap },
        ],
      },
      {
        title: 'Organizations',
        accent: 'violet',
        items: [
          { title: 'Corporate Broadcasts', href: '/corporate-broadcast-detailed', icon: Briefcase },
          { title: 'Conferences', href: '/conference-and-multitrack', icon: Presentation },
          { title: 'Civic Events', href: '/civic-events-detailed', icon: Landmark },
          { title: 'Assured Event', href: '/assured-event', icon: BadgeCheck },
        ],
      },
      {
        title: 'Planning & help',
        accent: 'pink',
        items: [
          { title: 'Live Events Overview', href: '/live-events-overview', icon: CalendarDays },
          { title: 'Secure Audience Access', href: '/secure-audience-access', icon: Ticket },
          { title: 'Viewer Help', href: '/faqs-and-support', icon: LifeBuoy },
          { title: 'Plan a Live Event', href: '/plan-a-live-event', icon: CalendarPlus, bold: true },
        ],
      },
    ],
    card: {
      layout: 'split',
      image: '/images/dropdowns/live-events-stage.webp',
      title: 'Plan a live event',
      description: 'Tell us your event date, audience size and production needs.',
      cta: 'Plan a Live Event',
      href: '/plan-a-live-event',
    },
  },
  {
    name: 'Developers',
    href: '/developers',
    columns: [
      {
        title: 'Get started',
        accent: 'teal',
        items: [
          { title: 'Developer Overview', href: '/developers-overview', icon: Terminal },
          { title: 'Quickstart', href: '/quick-start', icon: Rocket },
          { title: 'Documentation', href: '/developer-documentation', icon: BookOpen },
          { title: 'Sample Applications', href: '/sample-application', icon: AppWindow },
        ],
      },
      {
        title: 'Build & integrate',
        accent: 'violet',
        items: [
          { title: 'API Reference', href: '/developer-api-reference', icon: Braces },
          { title: 'Authentication', href: '/authentication', icon: Fingerprint },
          { title: 'SDKs', href: '/developer-sdk', icon: Package },
          { title: 'Webhooks & Events', href: '/developer-webhooks-events', icon: Webhook },
        ],
      },
      {
        title: 'Video workflows',
        accent: 'pink',
        items: [
          { title: 'Live Streaming API', href: '/live-streaming-api', icon: Radio },
          { title: 'Video on Demand API', href: '/developer-video-demand-api', icon: FilePlay },
          { title: 'Player Integrations', href: '/developer-player-integrations', icon: MonitorPlay },
          { title: 'Changelog', href: '/developers-changelog', icon: ListChecks },
        ],
      },
    ],
    card: {
      layout: 'fade',
      image: '/images/dropdowns/developers-quickstart.webp',
      title: 'Start with Quickstart',
      description: 'A short path to your first working example.',
      cta: 'Open Quickstart',
      href: '/quick-start',
    },
  },
  {
    name: 'Plans & Pricing',
    href: '/pricing-overview',
    columns: [
      {
        title: 'Compare',
        accent: 'teal',
        items: [
          { title: 'Plans & Pricing', href: '/pricing-overview', icon: Tags },
          { title: 'Developer Access', href: '/pricing-developer-access', icon: Code },
          { title: 'Enterprise Plans', href: '/pricing-enterprise-plans', icon: Building2 },
        ],
      },
      {
        title: 'Get a quote',
        accent: 'violet',
        items: [
          { title: 'Plan a Live Event', href: '/plan-a-live-event', icon: CalendarPlus, bold: true },
          { title: 'Talk to an Expert', href: '/talk-to-an-expert', icon: Headset, bold: true },
        ],
      },
    ],
    card: {
      layout: 'banner',
      image: '/images/dropdowns/pricing-managed-events.webp',
      title: 'Managed events',
      description: 'Tell us your event date, audience size and production needs.',
      cta: 'Plan a Live Event',
      href: '/plan-a-live-event',
    },
  },
];

export const UTILITY_MENUS: UtilityMenu[] = [
  {
    name: 'Company',
    href: '/company-overview',
    accent: 'teal',
    image: '/images/dropdowns/company-banner.webp',
    panelClassName: '-left-6',
    items: [
      { title: 'About Zoiko Stream', href: '/about-us', icon: Info },
      { title: 'Leadership', href: '/leadership', icon: Users },
      { title: 'Careers', href: '/carrers', icon: Briefcase },
      { title: 'Partners', href: '/partners', icon: Handshake },
      { title: 'Newsroom', href: '/newsroom', icon: Newspaper },
      { title: 'Contact Us', href: '/contact-us', icon: Mail },
    ],
  },
  {
    name: 'Resources',
    href: '/resource-overview',
    accent: 'violet',
    image: '/images/dropdowns/resources-banner.webp',
    panelClassName: '-left-[136px]',
    items: [
      { title: 'Resource Center', href: '/resource-overview', icon: Library },
      { title: 'Guides', href: '/resource-guides', icon: BookOpen },
      { title: 'Architecture', href: '/resource-architecture', icon: Network },
      { title: 'Video Tutorials', href: '/resource-video-tutorial', icon: CirclePlay },
      { title: 'Case Studies', href: '/resource-case-studies', icon: Trophy },
      { title: 'Webinars & Events', href: '/resource-webinar-and-events', icon: Video },
    ],
  },
  {
    name: 'Support',
    href: '/support-help-center',
    accent: 'pink',
    image: '/images/dropdowns/support-banner.webp',
    panelClassName: '-left-[305px]',
    items: [
      { title: 'Help Center', href: '/support-help-center', icon: LifeBuoy },
      { title: 'Live Events Help', href: '/live-events-support', icon: CalendarDays },
      { title: 'Developer Support', href: '/zoikostream-developer-support', icon: Code },
      { title: 'Enterprise Support', href: '/support-enterprise', icon: Building2 },
      { title: 'Accessibility Help', href: '/support-accessibility-help', icon: Accessibility },
      { title: 'Contact Support', href: '/zoikostream-contact-support', icon: MessageCircle },
    ],
  },
];

export const UTILITY_LINKS = [
  { name: 'Trust Center', href: '/company-trust-center' },
  { name: 'System Status', href: '/zoikostream-status', status: true },
];
