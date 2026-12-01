export const SITE = {
  name: 'Aadi Shakti Enterprises',
  tagline: 'Powering development. Energizing futures.',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://aadishaktigroup.co.in').replace(/\/$/, ''),
  email: 'info@aadishaktigroup.in',
  phones: [
    { label: 'Sandeep Kumar', display: '+91 8571889995', tel: '+918571889995' },
    { label: 'Arvil Singh', display: '+91 9810731389', tel: '+919810731389' },
  ],
  founded: '2018',
} as const;

export const NAV = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/quality', label: 'Quality & Safety' },
  { href: '/clients', label: 'Clients' },
] as const;

export const SERVICE_OPTIONS = [
  'Electrical and power installations',
  'Power substations',
  'Telecom and fibre networks',
  'Mechanical works',
  'Civil and geotechnical works',
  'Something else',
] as const;
