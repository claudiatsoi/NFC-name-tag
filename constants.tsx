
import { Profile } from './types';

export const MOCK_PROFILE: Profile = {
  id: 'alex-rivers',
  fullName: 'Alex Rivers',
  title: 'SENIOR PRODUCT DESIGNER',
  location: 'San Francisco, CA',
  avatarUrl: 'https://picsum.photos/seed/alexrivers/400/400',
  about: 'Crafting high-growth startup ecosystems & human-centric design systems at InnovateTech. Focused on the intersection of AI, UX, and scalability. Let\'s talk product.',
  phone: '+1 (415) 555-0123',
  email: 'alex@innovatetech.io',
  website: 'alexrivers.design',
  socials: [
    { platform: 'linkedin', url: 'https://linkedin.com' },
    { platform: 'twitter', url: 'https://twitter.com' },
    { platform: 'github', url: 'https://github.com' },
    { platform: 'dribbble', url: 'https://dribbble.com' },
  ]
};

export const COLORS = {
  primary: '#12c2e9', // Primary Cyan from the UI
  secondary: '#c471ed',
  accent: '#f64f59',
};
