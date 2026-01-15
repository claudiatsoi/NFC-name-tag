
import { Profile } from '../types';

export const downloadVCard = (profile: Profile) => {
  const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${profile.fullName}
TITLE:${profile.title}
TEL;TYPE=CELL:${profile.phone}
EMAIL;TYPE=INTERNET:${profile.email}
URL:${profile.website}
NOTE:${profile.about.replace(/\n/g, ' ')}
ADR;TYPE=WORK:;;;${profile.location};;;
END:VCARD`;

  const blob = new Blob([vcard], { type: 'text/vcard' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${profile.fullName.replace(/\s+/g, '_')}.vcf`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
