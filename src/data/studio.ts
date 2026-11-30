import { SocialLink, StudioInfo } from '../types';
import { InstagramIcon, LinkedinIcon, YoutubeIcon } from '../components/common/Icons';

export const STUDIO_INFO: StudioInfo = {
  name: 'Black Mirror Production',
  tagline: 'Digital Video Commercials & Brand Cinema',
  location: 'Multan, Pakistan',
  email: 'inquiries@blackmirrorpro.com',
  hours: 'Monday – Saturday: 09:00 – 19:00 (UTC+5)',
  standards: [
    'ARRI & RED 8K SENSORS',
    '4K PRORES & RAW WORKFLOW',
    'FULL-SUITE IN-HOUSE POST',
  ],
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/blackmirrorpro',
    icon: InstagramIcon,
    label: 'Instagram studio channel',
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/company/blackmirrorpro',
    icon: LinkedinIcon,
    label: 'LinkedIn company page',
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@blackmirrorpro',
    icon: YoutubeIcon,
    label: 'YouTube cinema showcase',
  },
];
