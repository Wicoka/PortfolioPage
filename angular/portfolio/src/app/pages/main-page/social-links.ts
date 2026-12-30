export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

// Shown in the footer and listed as the person's profiles in the structured data (SeoService).
export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/viktor-szőke-2a680112a/',
    icon: 'bxl-linkedin',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/szoke.viktor95/',
    icon: 'bxl-instagram-alt',
  },
  {
    label: 'Twitter',
    href: 'https://twitter.com/Wicoka00',
    icon: 'bxl-twitter',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/100000383629148',
    icon: 'bxl-facebook',
  },
];
