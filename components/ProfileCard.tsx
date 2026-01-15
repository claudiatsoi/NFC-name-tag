
import React, { useState } from 'react';
import { Profile } from '../types';
import { LinkedInIcon, TwitterIcon, GithubIcon, DribbbleIcon } from './Icon';
import { downloadVCard } from '../services/vcard';
import ContactExchangeModal from './ContactExchangeModal';

interface ProfileCardProps {
  profile: Profile;
  darkMode: boolean;
  onToggleTheme: () => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile, darkMode, onToggleTheme }) => {
  const [isExchangeOpen, setIsExchangeOpen] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profile.fullName} | ConnectCard`,
          text: `Connect with ${profile.fullName} on ConnectCard`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      alert('Sharing is not supported on this browser. Copy the URL to share.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-4 sm:p-8 animate-in fade-in duration-700">
      {/* Container */}
      <div className="w-full max-w-[440px] bg-white dark:bg-slate-900 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col transition-colors duration-300">
        
        {/* Header */}
        <div className="px-8 pt-8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#12c2e9] rounded-lg flex items-center justify-center text-white">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <span className="font-bold text-slate-800 dark:text-white tracking-tight uppercase text-sm">ConnectCard</span>
          </div>
          <button 
            onClick={handleShare}
            className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-slate-100 transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>
        </div>

        {/* Profile Info */}
        <div className="px-8 pt-10 text-center">
          <div className="relative inline-block">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl mx-auto">
              <img src={profile.avatarUrl} alt={profile.fullName} className="w-full h-full object-cover" />
            </div>
          </div>
          <h1 className="mt-6 text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">{profile.fullName}</h1>
          <p className="text-[10px] font-bold text-[#12c2e9] tracking-[0.1em] mt-1">{profile.title}</p>
          <div className="flex items-center justify-center gap-1 mt-2 text-slate-400">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            <span className="text-xs font-medium">{profile.location}</span>
          </div>
        </div>

        {/* Primary Actions */}
        <div className="px-8 mt-8 space-y-3">
          <button 
            onClick={() => downloadVCard(profile)}
            className="w-full py-4 bg-[#12c2e9] text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#12c2e9]/30 hover:shadow-xl hover:opacity-95 transition-all transform active:scale-[0.98]"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
            Save to Contacts
          </button>
          <button 
            onClick={() => setIsExchangeOpen(true)}
            className="w-full py-4 bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-100 dark:border-slate-700 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition transform active:scale-[0.98]"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
            Exchange Contact
          </button>
        </div>

        {/* Social Links */}
        <div className="px-8 mt-10 grid grid-cols-4 gap-4">
          {[
            { platform: 'linkedin', icon: LinkedInIcon },
            { platform: 'twitter', icon: TwitterIcon },
            { platform: 'github', icon: GithubIcon },
            { platform: 'dribbble', icon: DribbbleIcon },
          ].map((social) => (
            <div key={social.platform} className="text-center">
              <a 
                href={profile.socials.find(s => s.platform === social.platform)?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-800 dark:text-white mx-auto hover:bg-[#12c2e9] hover:text-white transition-colors duration-300"
              >
                <social.icon className="w-5 h-5" />
              </a>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-2 block">{social.platform === 'twitter' ? 'X (TWITTER)' : social.platform}</span>
            </div>
          ))}
        </div>

        {/* About Section */}
        <div className="px-8 mt-10">
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#12c2e9]"></div>
              <h3 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-[0.2em]">About</h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              {profile.about}
            </p>
          </div>
        </div>

        {/* Detailed Contact Info */}
        <div className="px-8 mt-6 pb-12 space-y-4">
          {[
            { label: 'MOBILE', value: profile.phone, icon: (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
            )},
            { label: 'EMAIL', value: profile.email, icon: (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
            )},
            { label: 'WEBSITE', value: profile.website, icon: (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
            )},
          ].map((item) => (
            <div key={item.label} className="flex items-center p-4 bg-white dark:bg-slate-800 border border-slate-50 dark:border-slate-700/50 rounded-[2rem] shadow-sm">
              <div className="w-10 h-10 rounded-2xl bg-[#12c2e9]/10 text-[#12c2e9] flex items-center justify-center mr-4">
                {item.icon}
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider">{item.label}</span>
                <span className="text-sm font-bold text-slate-700 dark:text-white">{item.value}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Branding */}
        <div className="bg-slate-50/50 dark:bg-slate-800/30 p-8 text-center flex flex-col items-center">
          <span className="text-[10px] font-bold text-slate-300 dark:text-slate-500 uppercase tracking-[0.25em] mb-6">Powered by ConnectCard</span>
          
          {/* Bottom Bar Controls */}
          <div className="bg-white dark:bg-slate-800 rounded-full px-6 py-3 flex items-center gap-6 shadow-xl shadow-black/5">
            <button 
              onClick={onToggleTheme}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition"
            >
              {darkMode ? (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z"/></svg>
              ) : (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.1 2.9C11.1 2.9 10.1 3 9.1 3.2 13.1 4.7 16 8.5 16 13c0 4.5-2.9 8.3-6.9 9.8 1 .2 2 .3 3 .3 6.1 0 11-4.9 11-11s-4.9-10.2-11-10.2z"/></svg>
              )}
            </button>
            <div className="w-px h-4 bg-slate-200 dark:bg-slate-700"></div>
            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M3 11h8V3H3v8zm2-6h4v4H5V5zM3 21h8v-8H3v8zm2-6h4v4H5v-4zM13 3v8h8V3h-8zm6 6h-4V5h4v4zM13 13h2v2h-2v-2zm2 2h2v2h-2v-2zm2-2h2v2h-2v-2zm2 2h2v2h-2v-2zm-2 2h2v2h-2v-2zm0-4h2v2h-2v-2zm-2 2h2v2h-2v-2zm-2 2h2v2h-2v-2z"/></svg>
            </button>
            <div className="w-px h-4 bg-slate-200 dark:bg-slate-700"></div>
            <span className="text-[10px] font-bold text-slate-300 dark:text-slate-500 uppercase">V1.2.4</span>
          </div>
        </div>
      </div>

      <ContactExchangeModal 
        isOpen={isExchangeOpen} 
        onClose={() => setIsExchangeOpen(false)} 
        onSubmit={(data) => console.log('Exchanging with:', data)}
      />
    </div>
  );
};

export default ProfileCard;
