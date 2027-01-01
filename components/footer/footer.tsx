import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';

type FooterSection = {
  title: string;
  links: { name: string; href: string; arrow?: boolean }[];
};

const SIGN_IN_URL = 'https://get.zoikostream.com/login';

// Some labels intentionally open different pages than the header does
// (e.g. Webhooks, Documentation, API Reference, Trust Center have footer-specific pages).
const PRODUCT_SECTIONS: FooterSection[] = [
  {
    title: 'Platform',
    links: [
      { name: 'Platform Overview', href: '/platform-overview' },
      { name: 'Live Streaming', href: '/live-streaming' },
      { name: 'Video on Demand', href: '/platform-video-on-demand' },
      { name: 'Real-Time Contribution', href: '/real-time-contribution' },
      { name: 'Enterprise Broadcasting', href: '/platform-enterprise-broadcasting' },
      { name: 'Stream Monitoring', href: '/platform-stream-monitoring' },
      { name: 'Recording & Replay', href: '/platform-recording-replay' },
      { name: 'Captions & Translation', href: '/platform-captions-and-translation' },
      { name: 'Secure Playback', href: '/platform-secure-playback' },
      { name: 'Access Control', href: '/platform-access-control' },
      { name: 'Video Analytics', href: '/platform-video-analytics' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { name: 'Solutions Overview', href: '/solutions-overview' },
      { name: 'Build Video into a Product', href: '/build-video-into-product' },
      { name: 'Broadcast Globally', href: '/Broadcast-globally' },
      { name: 'Secure Enterprise Video', href: '/secure-enterprise-video' },
      { name: 'Product Teams', href: '/solutions-developer-product-teams' },
      { name: 'Enterprise Teams', href: '/solutions-enterprise' },
      { name: 'Media & Communications', href: '/solutions-media-communication' },
      { name: 'Education', href: '/solutions-education' },
      { name: 'Multilingual Video', href: '/accessible-multilingual' },
      { name: 'Enterprise Media Operations', href: '/enterprise-media' },
      { name: 'Managed Live Events', href: '/managed-live-events' },
    ],
  },
  {
    title: 'Live Events',
    links: [
      { name: 'Live Events Overview', href: '/live-events-overview' },
      { name: 'Memorials', href: '/memorials' },
      { name: 'Worship', href: '/workship-detailed' },
      { name: 'Weddings & Celebrations', href: '/wedding-celebration' },
      { name: 'Graduations', href: '/graduation-detailed' },
      { name: 'Corporate Broadcasts', href: '/corporate-broadcast-detailed' },
      { name: 'Conferences', href: '/live-event-conferences' },
      { name: 'Civic Events', href: '/civic-events-detailed' },
      { name: 'Assured Event', href: '/assured-event' },
      { name: 'Secure Audience Access', href: '/secure-audience-access' },
      { name: 'Viewer Help', href: '/faqs-and-support' },
      { name: 'Plan a Live Event', href: '/live-events-plan-a-live-event', arrow: true },
    ],
  },
  {
    title: 'Developers',
    links: [
      { name: 'Developer Overview', href: '/developers-overview' },
      { name: 'Quickstart', href: '/quick-start' },
      { name: 'Documentation', href: '/documentation-page' },
      { name: 'Sample Applications', href: '/sample-application' },
      { name: 'API Reference', href: '/api-reference' },
      { name: 'Authentication', href: '/authentication' },
      { name: 'SDKs', href: '/developer-sdk' },
      { name: 'Webhooks & Events', href: '/webhooks' },
      { name: 'Live Streaming API', href: '/live-streaming-api' },
      { name: 'Video on Demand API', href: '/developer-video-demand-api' },
      { name: 'Player Integrations', href: '/developer-player-integrations' },
      { name: 'Changelog', href: '/developers-changelog' },
    ],
  },
  {
    title: 'Plans & Pricing',
    links: [
      { name: 'Compare Plans', href: '/pricing-overview' },
      { name: 'Developer Access', href: '/pricing-developer-access' },
      { name: 'Enterprise Plans', href: '/pricing-enterprise-plans' },
      { name: 'Plan a Live Event', href: '/live-events-plan-a-live-event' },
      { name: 'Talk to an Expert', href: '/talk-to-an-expert' },
    ],
  },
];

const COMPANY_SECTIONS: FooterSection[] = [
  {
    title: 'Company',
    links: [
      { name: 'About Zoiko Stream', href: '/about-us' },
      { name: 'Leadership', href: '/leadership' },
      { name: 'Careers', href: '/carrers' },
      { name: 'Partners', href: '/partners' },
      { name: 'Newsroom', href: '/newsroom' },
      { name: 'Contact Us', href: '/contact-us' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Resource Center', href: '/resource-overview' },
      { name: 'Guides', href: '/resource-guides' },
      { name: 'Architecture', href: '/resource-architecture' },
      { name: 'Video Tutorials', href: '/resource-video-tutorial' },
      { name: 'Case Studies', href: '/resource-case-studies' },
      { name: 'Webinars & Events', href: '/resource-webinar-and-events' },
    ],
  },
  {
    title: 'Support',
    links: [
      { name: 'Help Center', href: '/support-help-center' },
      { name: 'Live Events Help', href: '/live-events-support' },
      { name: 'Developer Support', href: '/zoikostream-developer-support' },
      { name: 'Enterprise Support', href: '/support-enterprise' },
      { name: 'Accessibility Help', href: '/support-accessibility-help' },
      { name: 'Contact Support', href: '/zoikostream-contact-support' },
    ],
  },
  {
    title: 'Trust & Security',
    links: [
      { name: 'Trust Center', href: '/footer-trust-center' },
      { name: 'Security', href: '/platform-media-security' },
      { name: 'Compliance', href: '/zoikostream-trust-center-compliance' },
      { name: 'Data Protection', href: '/zoikostream-data-protection' },
      { name: 'Subprocessors', href: '/subprocessors' },
      { name: 'Responsible Disclosure', href: '/responsible-disclosure' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { name: 'Legal Center', href: '/legal-overview' },
      { name: 'Terms of Service', href: '/terms-of-service' },
      { name: 'Privacy Notice', href: '/zoikostream-privacy-notice' },
      { name: 'Cookie Notice', href: '/cookie-notice' },
      { name: 'Acceptable Use', href: '/acceptable-use' },
      { name: 'Data Processing Addendum', href: '/data-processing-addendum' },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/zoiko-stream',
    path: 'M5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM3.56 9h3.56v11.45H3.56V9zM9.35 9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9z',
  },
  {
    name: 'X',
    href: 'https://x.com/ZoikoStream',
    path: 'M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@ZoikoStream',
    path: 'M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/zoikostream/',
    path: 'M9.1 23.69v-7.98H6.63v-3.67H9.1v-1.58c0-4.08 1.85-5.98 5.86-5.98.76 0 2.07.15 2.61.3v3.32c-.28-.03-.78-.04-1.39-.04-1.97 0-2.73.74-2.73 2.68v1.3h3.92l-.67 3.67h-3.25v8.24c-1.5.18-2.9.14-4.35-.26z',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/zoikostream/',
    path: 'M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.18 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.41-11.85a1.44 1.44 0 1 0 0 2.89 1.44 1.44 0 0 0 0-2.89z',
  },
];

const OFFICES = [
  {
    name: 'Global Headquarters',
    lines: ['1401 21st Street, Suite R', 'Sacramento, CA 95811', 'United States'],
  },
  {
    name: 'European Headquarters',
    lines: ['167–169 Great Portland Street', '5th Floor, London W1W 5PF', 'United Kingdom'],
  },
  {
    name: 'Pan-African Headquarters',
    lines: ['9th Floor, 5th Street, Sandhurst', 'Sandton, Johannesburg', 'Gauteng 2196, South Africa'],
  },
  {
    name: 'Pan-Asian Headquarters',
    lines: [
      'No. 17, 2nd Floor, 7th Main Road',
      'II Stage, Hoysala Nagar, Indiranagar',
      'Bengaluru North, Bengaluru',
      'Karnataka 560038, India',
    ],
  },
];

const LEGAL_LINKS = [
  { name: 'Sitemap', href: '/sitemap.xml' },
  { name: 'Cookie Settings', href: '/cookie-notice' },
  { name: 'Privacy Choices', href: '/privacy' },
  { name: 'Accessibility', href: '/accessibility-inclusion' },
];

const CONTAINER = 'mx-auto w-full max-w-[1536px] px-5 sm:px-8 xl:px-10';

function LinkGrid({ sections, decorated = false }: { sections: FooterSection[]; decorated?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
      {sections.map((section, index) => (
        <div key={section.title} className="flex flex-col">
          <h2 className="text-[20px] font-bold leading-tight xl:text-[24px] 2xl:text-[28px]">{section.title}</h2>
          <ul className="mt-3 space-y-1.5 text-[14px] font-medium leading-snug xl:space-y-1 xl:text-[16px] 2xl:text-[18px]">
            {section.links.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-2 text-white/90 transition-colors hover:text-[#01f3ff]"
                >
                  {link.name}
                  {link.arrow && <ArrowRight aria-hidden className="size-5" />}
                </Link>
              </li>
            ))}
          </ul>
          {decorated && index === sections.length - 1 && <Waves />}
        </div>
      ))}
    </div>
  );
}

function Waves() {
  return (
    <svg aria-hidden viewBox="0 0 260 60" fill="none" className="mt-auto hidden w-full max-w-[260px] pb-12 lg:block">
      <defs>
        <linearGradient id="footer-wave-a" x1="0" x2="260" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#01d7e7" stopOpacity="0.2" />
          <stop offset="0.25" stopColor="#2fd0e0" />
          <stop offset="0.75" stopColor="#3aa9d8" />
          <stop offset="1" stopColor="#3aa9d8" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="footer-wave-b" x1="0" x2="260" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8f6df7" stopOpacity="0.3" />
          <stop offset="0.3" stopColor="#a78bfa" />
          <stop offset="0.85" stopColor="#f07be8" />
          <stop offset="1" stopColor="#f07be8" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path d="M2 36C40 8 80 14 124 31s88 20 124-5" stroke="url(#footer-wave-a)" strokeWidth="2.5" />
      <path d="M14 53c44 8 78-6 110-22S208-3 258 8" stroke="url(#footer-wave-b)" strokeWidth="2.5" />
    </svg>
  );
}

// Not links yet: the Google Play and App Store listing URLs have not been supplied.
function StoreBadges() {
  return (
    <div className="flex flex-wrap justify-center gap-4 lg:flex-nowrap xl:gap-6">
      <div className="flex h-[68px] items-center gap-3 rounded-[10px] border border-white bg-black px-5 lg:px-4 xl:h-20 xl:px-7">
        <svg aria-hidden viewBox="0 0 46 52" className="h-10 w-auto xl:h-[50px]">
          <path fill="#00c3ff" d="M1 1.5v49L25 26z" />
          <path fill="#00e676" d="M1 1.5 25 26l8-8.2L4 .8C2.600 0 1.300.3 1 1.500z" />
          <path fill="#ffd500" d="m33 17.800-8 8.200 8 8.200 11-6.300c1.600-1 1.600-2.800 0-3.800z" />
          <path fill="#ff3a44" d="M1 50.500c.3 1.200 1.600 1.500 3 .7l29-17-8-8.200z" />
        </svg>
        <p className="font-medium leading-none">
          <span className="block text-[13px] xl:text-[16px]">GET IT ON</span>
          <span className="mt-1 block text-[22px] font-semibold xl:text-[27px]">Google Play</span>
        </p>
      </div>
      <div className="flex h-[68px] items-center gap-3 rounded-[10px] border border-white bg-black px-5 lg:px-4 xl:h-20 xl:gap-4 xl:px-7">
        <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="h-10 w-auto xl:h-12">
          <path d="M12.150 6.900c-.950 0-2.420-1.080-3.960-1.040-2.040.030-3.910 1.180-4.960 3.010-2.120 3.680-.550 9.100 1.520 12.090 1.010 1.450 2.210 3.090 3.790 3.040 1.520-.070 2.090-.990 3.940-.990 1.830 0 2.350.990 3.960.950 1.640-.030 2.680-1.480 3.680-2.950 1.160-1.690 1.640-3.320 1.660-3.410-.040-.010-3.180-1.220-3.220-4.860-.030-3.040 2.480-4.490 2.600-4.560-1.430-2.090-3.620-2.320-4.390-2.380-2-.160-3.680 1.090-4.610 1.090zM15.530 3.830c.840-1.010 1.400-2.430 1.250-3.830-1.210.050-2.660.800-3.530 1.820-.780.900-1.450 2.340-1.270 3.710 1.340.100 2.720-.690 3.560-1.700" />
        </svg>
        <p className="font-medium leading-none">
          <span className="block text-[13px] xl:text-[16px]">Download on the</span>
          <span className="mt-1 block text-[22px] font-semibold xl:text-[27px]">App Store</span>
        </p>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-[#00102a] font-inter text-white">
      {/* Brand band */}
      <div className="bg-white text-[#0a1433]">
        <div className={`${CONTAINER} flex flex-col items-center justify-between gap-6 py-6 lg:flex-row lg:py-5`}>
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:gap-7 sm:text-left">
            <Link href="/" className="shrink-0">
              <Image
                src="/images/zoikostream-logo-preview.png"
                alt="Zoiko Stream"
                width={296}
                height={66}
                className="h-[60px] w-auto object-contain xl:h-[76px]"
              />
            </Link>
            <p className="text-[17px] font-semibold leading-snug sm:border-l-2 sm:border-[#0a1433] sm:py-1 sm:pl-7 xl:text-[21px] 2xl:text-[24px]">
              Secure video infrastructure for apps,
              <br className="hidden sm:block" /> enterprise broadcasts, and managed live events.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap justify-center gap-3.5 text-[16px] 2xl:text-[20px]">
            <Link
              href="/start-building"
              className="flex h-12 items-center gap-2 rounded-[10px] bg-[#01f3ff] px-6 font-bold text-[#050b28] transition-colors hover:bg-[#7af8ff] 2xl:h-[56px]"
            >
              Start Building
              <ArrowRight aria-hidden className="size-5 2xl:size-6" />
            </Link>
            <Link
              href="/plan-a-live-event"
              className="flex h-12 items-center rounded-[10px] border-2 border-[#0a1433] px-6 font-semibold transition-colors hover:bg-[#0a1433] hover:text-white 2xl:h-[56px]"
            >
              Plan a Live Event
            </Link>
          </div>
        </div>
      </div>
      <div
        aria-hidden
        className="h-3 bg-[linear-gradient(90deg,#01f3ff_0%,#0db6f9_26%,#8f6df7_50%,#d149f6_75%,#f836f9_100%)]"
      />

      <div className={`${CONTAINER} pb-9 pt-4`}>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[16px] font-semibold 2xl:text-[20px]">
          <Link href="/talk-to-an-expert" className="inline-flex items-center gap-2 hover:text-[#01f3ff]">
            Talk to an Enterprise Expert
            <ArrowUpRight aria-hidden className="size-5" />
          </Link>
          <div className="flex items-center gap-6 xl:gap-10">
            <Link href="/zoikostream-status" className="hover:text-[#01f3ff]">
              System Status
            </Link>
            <span aria-hidden className="h-7 w-0.5 bg-white" />
            <Link href={SIGN_IN_URL} className="inline-flex items-center gap-2 hover:text-[#01f3ff]">
              Sign In
              <ArrowUpRight aria-hidden className="size-5" />
            </Link>
          </div>
        </div>

        <nav aria-label="Footer" className="mt-10 space-y-9">
          <LinkGrid sections={PRODUCT_SECTIONS} decorated />
          <LinkGrid sections={COMPANY_SECTIONS} />
        </nav>
      </div>

      {/* Apps and social */}
      <div className="border-y border-white/40 py-3.5">
        <div className="bg-[#071b3c] py-6">
          <div className={`${CONTAINER} flex flex-col items-center justify-between gap-8 lg:flex-row lg:gap-5 xl:gap-8`}>
            <StoreBadges />
            <span aria-hidden className="hidden h-[76px] w-0.5 bg-white xl:block" />
            <div className="flex flex-col items-center gap-5 sm:flex-row xl:gap-11">
              <p className="whitespace-nowrap text-[20px] font-semibold xl:text-[26px]">Follow Zoiko Stream</p>
              <ul className="flex gap-3 xl:gap-3.5">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex size-12 items-center justify-center rounded-full bg-[#28344f] transition-colors hover:bg-[#3b4a6b] xl:size-[62px]"
                    >
                      <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="size-6 xl:size-8">
                        <path d={social.path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Offices */}
      <div className="border-b border-white/40 py-7">
        <div className={`${CONTAINER} flex flex-col justify-between gap-8 sm:grid sm:grid-cols-2 xl:flex xl:flex-row`}>
          {OFFICES.map((office) => (
            <div key={office.name} className="flex gap-3.5">
              <MapPin aria-hidden className="size-8 shrink-0 text-[#01e5f5]" />
              <div>
                <h3 className="pt-0.5 text-[18px] font-bold 2xl:text-[21px]">{office.name}</h3>
                <address className="mt-2.5 text-[15px] font-medium not-italic leading-[25px] text-white/90 2xl:text-[17px]">
                  {office.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`${CONTAINER} flex flex-col justify-between gap-5 py-8 lg:flex-row lg:items-center`}>
        <div>
          <p className="text-[17px] font-medium 2xl:text-[20px]">© 2027 Zoiko Stream. All rights reserved.</p>
          <p className="mt-1 text-[14px] font-medium 2xl:text-[16px]">
            Operated within Zoiko Tech&nbsp; • &nbsp;Powered by Zoiko Cloud
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[16px] font-medium 2xl:gap-x-11 2xl:text-[20px]">
          {LEGAL_LINKS.map((link) => (
            <li key={link.name}>
              {link.href.endsWith('.xml') ? (
                <a href={link.href} className="hover:text-[#01f3ff]">
                  {link.name}
                </a>
              ) : (
                <Link href={link.href} className="hover:text-[#01f3ff]">
                  {link.name}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
