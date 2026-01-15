
export interface SocialLink {
  platform: 'linkedin' | 'twitter' | 'github' | 'dribbble';
  url: string;
}

export interface Profile {
  id: string;
  fullName: string;
  title: string;
  location: string;
  avatarUrl: string;
  about: string;
  phone: string;
  email: string;
  website: string;
  socials: SocialLink[];
}

export interface ExchangeContactData {
  name: string;
  email: string;
  phone: string;
}
