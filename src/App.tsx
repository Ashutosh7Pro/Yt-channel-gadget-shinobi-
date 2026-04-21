/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ReactNode, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home as HomeIcon, User, Mail, Cpu, Send, ExternalLink, ChevronRight, MessageSquare } from 'lucide-react';

// --- Types & Constants ---

type Screen = 'home' | 'about' | 'contact';

const CONTACT_EMAIL = 'beaconroutray@gmail.com';

// --- Components ---

const ScreenWrapper = ({ children }: { children: ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3, ease: 'easeOut' }}
    className="flex flex-col gap-6 p-6 pb-24"
  >
    {children}
  </motion.div>
);

const TechCard = ({ 
  children, 
  title, 
  icon: Icon, 
  borderType = 'standard' 
}: { 
  children: ReactNode; 
  title?: string; 
  icon?: any;
  borderType?: 'standard' | 'sky' | 'dashed';
}) => {
  const borderClasses = {
    standard: 'border-white/10',
    sky: 'border-l-4 border-l-neon-blue',
    dashed: 'border-dashed border-neon-blue/30'
  };

  return (
    <div className={`glass-card rounded-2xl p-5 relative overflow-hidden group transition-all duration-300 ${borderClasses[borderType]}`}>
      <div className="absolute top-0 right-0 p-2 opacity-5 group-hover:opacity-10 transition-opacity">
        {Icon && <Icon size={48} />}
      </div>
      {title && (
        <div className="flex items-center gap-2 mb-3">
          <div className={`w-2 h-2 rounded-full ${borderType === 'sky' ? 'bg-neon-blue' : 'bg-slate-600'}`} />
          <h3 className="text-white font-semibold text-sm uppercase tracking-tight">
            {title}
          </h3>
        </div>
      )}
      <div className="relative z-10 leading-relaxed text-slate-400 text-xs font-sans">
        {children}
      </div>
    </div>
  );
};

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '',
  icon: Icon
}: { 
  children: ReactNode; 
  onClick?: () => void; 
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  icon?: any;
}) => {
  const variants = {
    primary: 'bg-neon-blue hover:bg-neon-blue/80 text-deep-slate font-bold shadow-lg shadow-neon-blue/20 uppercase tracking-widest',
    secondary: 'bg-accent-blue/50 text-white border border-neon-blue/20 hover:bg-accent-blue',
    ghost: 'bg-transparent text-neon-cyan border border-neon-cyan/30 hover:border-neon-cyan hover:bg-neon-cyan/5'
  };

  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl transition-all duration-200 text-xs ${variants[variant]} ${className}`}
    >
      {Icon && <Icon size={14} />}
      {children}
    </button>
  );
};

// --- Screens ---

const HomeScreen = ({ onContactClick }: { onContactClick: () => void }) => (
  <ScreenWrapper>
    <div className="mt-10 flex flex-col items-center text-center space-y-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring' }}
        className="w-12 h-12 bg-accent-blue border border-neon-blue/30 rounded-xl flex items-center justify-center glow-blue mb-4"
      >
        <Cpu size={24} className="text-neon-cyan" />
      </motion.div>
      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-white tracking-tight leading-tight">
          GADGET <span className="text-neon">SHINOBI</span>
        </h1>
        <p className="text-neon-blue/60 font-mono text-[10px] uppercase tracking-widest">
          Smart Gadgets | Smart Life
        </p>
      </div>
    </div>

    <TechCard title="WELCOME MESSAGE" borderType="sky">
      <p>
        Step into the future of lifestyle tech. Explore curated gadgets designed to sharpen your daily flow.
      </p>
    </TechCard>

    <div className="grid grid-cols-1 gap-4">
      <TechCard title="ABOUT MISSION">
        <p>Gadget Shinobi is a tech-focused brand sharing trending and useful gadgets to make life easier and smarter.</p>
      </TechCard>
    </div>

    <TechCard title="DIRECT CONTACT" borderType="dashed" icon={Mail}>
      <div className="flex justify-between items-center mb-3">
        <span className="text-[10px] font-mono text-neon-cyan opacity-60 italic uppercase tracking-tighter">Shinobi-LNK</span>
      </div>
      <div className="bg-black/40 rounded-lg p-3 border border-white/5 mb-3 text-center">
        <span className="text-neon-cyan/80 font-mono text-xs">{CONTACT_EMAIL}</span>
      </div>
      <Button onClick={onContactClick} variant="primary" className="w-full">
        Send Email
      </Button>
    </TechCard>
  </ScreenWrapper>
);

const AboutScreen = () => (
  <ScreenWrapper>
    <div className="flex items-center gap-4 mb-4">
      <div className="w-12 h-12 rounded-lg bg-neon-blue/10 border border-neon-blue/40 flex items-center justify-center">
        <User size={24} className="text-neon-blue" />
      </div>
      <div>
        <h2 className="text-xl font-bold tracking-tight">The Brand</h2>
        <p className="text-gray-500 text-sm">Gadget Shinobi v1.0.4</p>
      </div>
    </div>

    <TechCard title="Our Protocol" icon={User}>
      <p className="mb-4">
        Gadget Shinobi is a tech-focused brand sharing trending and useful gadgets to make life easier and smarter. 
      </p>
      <p>
        We believe that the right tools can transform your daily existence. Our goal is to filter the noise 
        and bring you only the most innovative and practical technology on the market.
      </p>
    </TechCard>

    <div className="space-y-4">
      <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 px-1">Social Intel</h3>
      <div className="space-y-2">
        {['YouTube Network', 'Instagram Stream', 'Tech Community'].map((item) => (
          <div key={item} className="glass p-4 rounded-lg flex items-center justify-between border-white/5 hover:border-white/10 transition-colors">
            <span className="text-sm font-medium">{item}</span>
            <ChevronRight size={16} className="text-neon-blue" />
          </div>
        ))}
      </div>
    </div>

    <TechCard>
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-bold text-sm">Offline Support Active</h4>
          <p className="text-xs text-gray-500">Core data stored locally</p>
        </div>
        <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
      </div>
    </TechCard>
  </ScreenWrapper>
);

const ContactScreen = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<null | 'sent'>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setStatus('sent');
    setTimeout(() => setStatus(null), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleEmailClick = () => {
    window.location.href = `mailto:${CONTACT_EMAIL}`;
  };

  return (
    <ScreenWrapper>
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-lg bg-neon-blue/10 border border-neon-blue/40 flex items-center justify-center">
          <Mail size={24} className="text-neon-blue" />
        </div>
        <div>
          <h2 className="text-xl font-bold tracking-tight">Direct Patch</h2>
          <p className="text-gray-500 text-sm">Secure Communication Line</p>
        </div>
      </div>

      <TechCard title="Interface Data" icon={Mail}>
        <p className="text-gray-400 text-sm mb-4">For business inquiries and collaborations:</p>
        <div className="bg-tech-gray/50 border border-white/5 p-4 rounded-lg mb-4 flex items-center justify-between group">
          <code className="text-neon-blue font-mono text-sm break-all">{CONTACT_EMAIL}</code>
        </div>
        <Button onClick={handleEmailClick} variant="primary" className="w-full" icon={ExternalLink}>
          Send Email
        </Button>
      </TechCard>

      <form onSubmit={handleSubmit} className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 px-1 mt-6">Message Uplink</h3>
        
        <div className="space-y-2">
          <label className="text-[10px] uppercase font-bold tracking-widest text-gray-500 flex items-center gap-2">
            Subject ID
          </label>
          <input
            required
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-tech-gray border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-neon-blue transition-colors placeholder:text-gray-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] uppercase font-bold tracking-widest text-gray-500">
            Return Address
          </label>
          <input
            required
            type="email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-tech-gray border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-neon-blue transition-colors placeholder:text-gray-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] uppercase font-bold tracking-widest text-gray-500">
            Encrypted Data
          </label>
          <textarea
            required
            rows={4}
            placeholder="Message details..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full bg-tech-gray border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-neon-blue transition-colors placeholder:text-gray-700 resize-none"
          />
        </div>

        <Button variant="ghost" className="w-full" icon={Send}>
          {status === 'sent' ? 'Message Transmitted' : 'Initialize Transmit'}
        </Button>
        
        {status === 'sent' && (
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="text-center text-xs text-green-500 font-mono uppercase tracking-widest"
          >
            Transmission Successful
          </motion.p>
        )}
      </form>
    </ScreenWrapper>
  );
};

// --- App Layout ---

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');

  const navItems: { id: Screen; icon: any; label: string }[] = [
    { id: 'home', icon: HomeIcon, label: 'Home' },
    { id: 'about', icon: User, label: 'About' },
    { id: 'contact', icon: Mail, label: 'Contact' },
  ];

  return (
    <div className="min-h-screen bg-deep-slate font-sans text-white max-w-md mx-auto relative shadow-2xl overflow-hidden tech-grid shadow-neon-blue/20">
      {/* Background Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-0 w-full h-[180px] bg-gradient-to-b from-neon-blue/10 to-transparent" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 glass-card bg-deep-blue/80 backdrop-blur-md px-8 py-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-accent-blue border border-neon-blue/30 rounded-xl flex items-center justify-center">
            <Cpu size={20} className="text-neon-cyan" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-tight text-xs uppercase">SYST_GSHINOBI</span>
            <span className="text-[8px] text-neon-blue font-mono opacity-60">CORE_INIT // v1.02</span>
          </div>
        </div>
        <div className="px-3 py-1 rounded-full border border-neon-blue/20 bg-neon-blue/5 text-[10px] font-mono text-neon-blue uppercase tracking-tighter">
          Online
        </div>
      </header>

      {/* Content */}
      <main className="relative z-10 min-h-[calc(100vh-160px)] overflow-y-auto">
        <AnimatePresence mode="wait">
          {currentScreen === 'home' && (
            <motion.div key="home">
              <HomeScreen onContactClick={() => setCurrentScreen('contact')} />
            </motion.div>
          )}
          {currentScreen === 'about' && (
            <motion.div key="about">
              <AboutScreen />
            </motion.div>
          )}
          {currentScreen === 'contact' && (
            <motion.div key="contact">
              <ContactScreen />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Mobile Navigation */}
      <nav className="fixed bottom-0 left-0 w-full max-w-md mx-auto z-50 glass-card bg-deep-blue/90 backdrop-blur-md border-t border-white/5 px-8 pt-4 pb-8 flex justify-around items-center rounded-t-[32px]">
        {navItems.map((item) => {
          const isActive = currentScreen === item.id;
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              onClick={() => setCurrentScreen(item.id)}
              className={`flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? 'text-neon-cyan' : 'text-slate-500 opacity-40'}`}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-glow-dot"
                  className="w-1 h-1 bg-neon-cyan rounded-full mb-1"
                />
              )}
              <Icon size={20} />
            </button>
          );
        })}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-white/10 rounded-full"></div>
      </nav>
    </div>
  );
}
