
import React, { useState, useEffect } from 'react';
import ProfileCard from './components/ProfileCard';
import { MOCK_PROFILE } from './constants';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Sync theme with body class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.remove('bg-[#f0f9fb]');
      document.body.classList.add('bg-slate-950');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('bg-slate-950');
      document.body.classList.add('bg-[#f0f9fb]');
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(prev => !prev);

  return (
    <div className="min-h-screen">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#12c2e9] opacity-10 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#c471ed] opacity-10 blur-[100px] rounded-full"></div>
      </div>

      <main className="transition-all duration-300">
        <ProfileCard 
          profile={MOCK_PROFILE} 
          darkMode={darkMode} 
          onToggleTheme={toggleTheme} 
        />
      </main>
    </div>
  );
};

export default App;
