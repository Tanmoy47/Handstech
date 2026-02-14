import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ArrowRight,
  Mail,
  Phone,
  MessageCircle,
  Video,
  ShoppingCart,
  Palette,
  Cpu,
  CheckCircle,
  LogOut,
  Save,
  Edit2,
  Trash2,
  Plus,
  ChevronDown,
  Settings,
  Home as HomeIcon,
  Briefcase,
  Code,
  Zap,
  Moon,
  Sun,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

// --- Types ---
type Project = {
  id: number;
  title: string;
  category: string;
  image: string;
  size: 'small' | 'medium' | 'large';
  description?: string;
  url?: string;
};

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
};


// --- Global Arrays ---
const SERVICES = [
  {
    icon: <ShoppingCart className="w-8 h-8" />,
    title: 'E‑Commerce',
    description: 'Turnkey online stores, payment integration, and conversion-optimized product experiences.',
  },
  {
    icon: <Palette className="w-8 h-8" />,
    title: 'Portfolio',
    description: 'Showcase-driven portfolio sites with beautiful layouts and fast performance.',
  },
  {
    icon: <Cpu className="w-8 h-8" />,
    title: 'Management System',
    description: 'Custom Management Systems with admin panels and workflows.',
  },
];

const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'E‑Commerce Platform',
    category: 'E‑Commerce',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1200',
    size: 'large',
    description: 'Full-featured online store with product management.',
    url: '#'
  },
  {
    id: 2,
    title: 'Creative Portfolio',
    category: 'Portfolio',
    image: 'https://images.unsplash.com/photo-1504691342899-ef0f7a4b3a6f?auto=format&fit=crop&q=80&w=1200',
    size: 'medium',
    description: 'Showcase site focused on visual presentation.',
    url: '#'
  },
];

const PRODUCTS: Product[] = [
  { id: 101, name: 'Landing Page Starter', price: 499, category: 'Service Package', image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=80&w=400' },
];


// --- Admin Components ---
const AdminLogin = ({ onLogin }: { onLogin: () => void }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (password === 'admin123') {
      localStorage.setItem('adminLoggedIn', 'true');
      onLogin();
    } else {
      setError('Invalid password');
      setPassword('');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-black/70 border border-white/20 rounded-2xl p-8 w-full max-w-md"
      >
        <h1 className="font-display text-4xl text-white mb-2 text-center tracking-[-0.01em]">Admin Login</h1>
        <p className="text-center text-white/70 text-sm mb-6 uppercase tracking-[0.14em]">Premium Control Panel</p>
        {error && <div className="text-red-500 mb-4 text-center">{error}</div>}
        <input
          type="password"
          placeholder="Enter admin password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
          className="w-full bg-black border border-white/20 rounded-lg p-3 text-white mb-4 focus:border-amber-300/60 outline-none transition"
        />
        <button
          onClick={handleLogin}
          className="w-full px-4 py-3 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all"
        >
          Login
        </button>
      </motion.div>
    </div>
  );
};

const AdminDashboard = ({ onLogout }: { onLogout: () => void }) => {
  // 3-dot menu state
  // Sidebar always open, menu button never shown
  const [showMenuButton, setShowMenuButton] = useState(false);
  useEffect(() => {
    setShowMenuButton(false);
  }, []);

  // TopNav always visible
  const TopNav = () => (
    <div className="w-full flex items-center justify-between px-6 py-4 bg-black border-b border-white/20 sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setActiveTab('overview')}
          className="flex items-center gap-2 px-4 py-2 border border-amber-300/50 text-amber-100 rounded-full font-semibold transition-all hover:bg-amber-200/10"
        >
          <HomeIcon className="w-5 h-5" />
          Main Menu
        </button>
        <span className="ml-4 text-white/70 text-sm font-semibold uppercase tracking-[0.14em]">{menuItems.find(m => m.id === activeTab)?.label}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden xl:block text-[11px] text-white/55 uppercase tracking-[0.14em]">Ctrl/⌘+S Save • Alt+1-6 Tabs • Alt+N Add • Esc Home</span>
        <button
          onClick={onLogout}
          className="flex items-center gap-2 px-4 py-2 border border-red-500/50 text-red-300 rounded-full font-semibold transition-all hover:bg-red-500/10"
        >
          <LogOut className="w-5 h-5" /> Logout
        </button>
      </div>
    </div>
  );
  const [activeTab, setActiveTab] = useState('overview');
  const [saveMessage, setSaveMessage] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  
  // Site Content
  const [siteTitle, setSiteTitle] = useState(localStorage.getItem('siteTitle') || 'Handstech');
  const [siteDescription, setSiteDescription] = useState(localStorage.getItem('siteDescription') || 'Digital solutions for modern businesses');
  
  // Hero Section
  const [heroTitle, setHeroTitle] = useState(localStorage.getItem('heroTitle') || 'Digital Solutions for Your Business');
  const [heroSubtitle, setHeroSubtitle] = useState(localStorage.getItem('heroSubtitle') || 'We create beautiful, functional websites and management systems that transform your vision into reality.');
  
  // About Section
  const [aboutText1, setAboutText1] = useState(localStorage.getItem('aboutText1') || 'We are a team of passionate developers and designers dedicated to creating innovative digital solutions that help businesses succeed in the digital age.');
  const [aboutText2, setAboutText2] = useState(localStorage.getItem('aboutText2') || 'With years of experience, we help businesses of all sizes transform their ideas into reality with cutting-edge technology and beautiful design.');
  
  // Contact & Support
  const [email, setEmail] = useState(localStorage.getItem('contactEmail') || 'contact@handstech.com');
  const [phone, setPhone] = useState(localStorage.getItem('contactPhone') || '+1-555-0123');
  const [whatsapp, setWhatsapp] = useState(localStorage.getItem('whatsappLink') || 'https://wa.me/1234567890');
  const [zoomUrl, setZoomUrl] = useState(localStorage.getItem('zoomUrl') || 'https://zoom.us/my/handstech');
  
  // Services
  const [services, setServices] = useState<any[]>(() => {
    const saved = localStorage.getItem('adminServices');
    return saved ? JSON.parse(saved) : SERVICES;
  });
  const [editingService, setEditingService] = useState<any>(null);
  
  // Projects
  const [projects, setProjects] = useState<any[]>(() => {
    const saved = localStorage.getItem('adminProjects');
    return saved ? JSON.parse(saved) : PROJECTS;
  });
  const [editingProject, setEditingProject] = useState<any>(null);
  

  const handleSave = (key: string, value: string, label: string) => {
    localStorage.setItem(key, value);
    setSaveMessage(`✅ ${label} saved!`);
    setTimeout(() => setSaveMessage(''), 2000);
  };

  const saveSiteContent = () => {
    localStorage.setItem('siteTitle', siteTitle);
    localStorage.setItem('siteDescription', siteDescription);
    localStorage.setItem('heroTitle', heroTitle);
    localStorage.setItem('heroSubtitle', heroSubtitle);
    localStorage.setItem('aboutText1', aboutText1);
    localStorage.setItem('aboutText2', aboutText2);
    setSaveMessage('✅ Site content saved!');
    setTimeout(() => setSaveMessage(''), 2000);
  };

  const saveServices = () => {
    localStorage.setItem('adminServices', JSON.stringify(services));
    SERVICES.splice(0, SERVICES.length, ...services);
    setSaveMessage('✅ Services saved!');
    setTimeout(() => setSaveMessage(''), 2000);
  };

  const saveProjects = () => {
    localStorage.setItem('adminProjects', JSON.stringify(projects));
    PROJECTS.splice(0, PROJECTS.length, ...projects);
    setSaveMessage('✅ Projects saved!');
    setTimeout(() => setSaveMessage(''), 2000);
  };

  const saveContactSupport = () => {
    localStorage.setItem('contactEmail', email);
    localStorage.setItem('contactPhone', phone);
    localStorage.setItem('whatsappLink', whatsapp);
    localStorage.setItem('zoomUrl', zoomUrl);
    setSaveMessage('✅ Contact & support saved!');
    setTimeout(() => setSaveMessage(''), 2000);
  };

  const saveSystemInfo = () => {
    localStorage.setItem('siteTitle', siteTitle);
    localStorage.setItem('contactEmail', email);
    localStorage.setItem('contactPhone', phone);
    setSaveMessage('✅ System info saved!');
    setTimeout(() => setSaveMessage(''), 2000);
  };

  const deleteService = (id: number) => {
    setServices(services.filter((_, idx) => idx !== id));
  };

  const deleteProject = (id: number) => {
    setProjects(projects.filter((_, idx) => idx !== id));
  };

  const addService = () => {
    const newService = { icon: 'Cpu', title: 'New Service', description: 'Service description', subServices: [] };
    setServices([...services, newService]);
  };

  const addProject = () => {
    const newProject = { id: Date.now(), title: 'New Project', category: 'Portfolio', image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=80&w=1200', size: 'medium', description: 'Project description', url: '#' };
    setProjects([...projects, newProject]);
  };


  const menuItems = [
    { id: 'overview', label: 'Overview', icon: HomeIcon, badge: '6' },
    { id: 'site-content', label: 'Site Content', icon: Edit2 },
    { id: 'services', label: 'Services', icon: Briefcase, badge: services.length },
    { id: 'projects', label: 'Projects', icon: Palette, badge: projects.length },
    { id: 'messages', label: 'Messages', icon: MessageCircle },
    { id: 'contact', label: 'Contact', icon: Phone },
  ];
  // Messages state for admin (always up-to-date)
  const [messages, setMessages] = useState<any[]>([]);
  useEffect(() => {
    const updateMessages = () => {
      try {
        setMessages(JSON.parse(localStorage.getItem('submittedMessages') || '[]'));
      } catch {
        setMessages([]);
      }
    };
    updateMessages();
    window.addEventListener('storage', updateMessages);
    window.addEventListener('message-sent', updateMessages);
    return () => {
      window.removeEventListener('storage', updateMessages);
      window.removeEventListener('message-sent', updateMessages);
    };
  }, []);

  useEffect(() => {
    const tabOrder = ['overview', 'site-content', 'services', 'projects', 'messages', 'contact'];

    const handleKeyboardShortcuts = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tagName = target?.tagName;
      const isTypingField = !!target && (target.isContentEditable || tagName === 'INPUT' || tagName === 'TEXTAREA' || tagName === 'SELECT');

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (activeTab === 'overview') saveSystemInfo();
        if (activeTab === 'site-content') saveSiteContent();
        if (activeTab === 'services') saveServices();
        if (activeTab === 'projects') saveProjects();
        if (activeTab === 'contact') saveContactSupport();
        return;
      }

      if (isTypingField) return;

      if (e.altKey && /^[1-6]$/.test(e.key)) {
        e.preventDefault();
        setActiveTab(tabOrder[Number(e.key) - 1]);
        return;
      }

      if (e.altKey && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        if (activeTab === 'services') addService();
        if (activeTab === 'projects') addProject();
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        setActiveTab('overview');
      }
    };

    window.addEventListener('keydown', handleKeyboardShortcuts);
    return () => window.removeEventListener('keydown', handleKeyboardShortcuts);
  }, [activeTab, services, projects, siteTitle, email, phone, heroTitle, heroSubtitle, aboutText1, aboutText2, whatsapp, zoomUrl]);


  // --- Message Section Render Helper ---
  const handleDeleteMessage = (id: number) => {
    const updated = messages.filter((msg) => msg.id !== id);
    setMessages(updated);
    localStorage.setItem('submittedMessages', JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
    window.dispatchEvent(new Event('message-sent'));
  };

  const renderMessagesSection = () => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h2 className="font-display text-4xl text-white mb-10 flex items-center gap-2 tracking-[-0.01em]"><MessageCircle className="w-8 h-8 text-amber-200" />Messages</h2>
      {messages.length === 0 ? (
        <div className="p-6 border border-white/20 rounded-xl text-center bg-black/50 text-white/80">No messages yet.</div>
      ) : (
        <div className="space-y-6">
          {messages.slice().reverse().map((msg: any, idx: number) => (
            <motion.div
              key={msg.id || idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="border border-white/20 rounded-xl p-6 transition-all relative bg-black/50 text-white"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-lg font-bold text-amber-200">{msg.name}</span>
                <span className="text-xs ml-auto text-white/70">{msg.timestamp}</span>
                <button
                  onClick={() => handleDeleteMessage(msg.id)}
                  className="ml-4 px-2 py-1 text-xs bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded transition-all font-bold border border-red-600/30 hover:border-red-600/50"
                  title="Delete message"
                >
                  <Trash2 className="w-4 h-4 inline" /> Delete
                </button>
              </div>
              <div className="mb-2 text-white/80"><span className="font-semibold">Email:</span> {msg.email}</div>
              <div className="text-white/90 whitespace-pre-line">{msg.message}</div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );


  return (
    <div className="admin-panel flex h-screen bg-black overflow-hidden">
      {/* Sidebar Overlay */}
      <AnimatePresence>
        {/* Sidebar always open, overlay never shown */}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed md:static w-64 h-full bg-black border-r border-white/20 flex flex-col z-40 shadow-2xl"
      >
        {/* Sidebar Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-6 border-b border-white/20 bg-black"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full border border-amber-300/50 flex items-center justify-center">
              <Code className="w-5 h-5 text-amber-200" />
            </div>
            <div>
              <h1 className="font-display text-2xl text-white tracking-[-0.01em]">Admin</h1>
              <p className="text-xs text-white/60 mt-0.5 uppercase tracking-[0.14em]">Control Panel</p>
            </div>
          </div>
        </motion.div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => { setActiveTab(item.id); }}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center gap-3 group relative overflow-hidden ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 shadow-lg shadow-amber-200/20'
                    : 'text-white/75 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/15'
                }`}
              >
                {activeTab !== item.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-200/0 to-amber-300/0 group-hover:from-amber-200/10 group-hover:to-amber-300/10 transition-all" />
                )}
                <Icon className="w-5 h-5 flex-shrink-0 relative z-10" />
                <span className="font-medium relative z-10 flex-1">{item.label}</span>
                {item.badge && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className={`px-2 py-1 text-xs font-bold rounded-full ${
                      activeTab === item.id
                        ? 'bg-black/20 text-charcoal-900'
                        : 'bg-amber-200/20 text-amber-100'
                    }`}
                  >
                    {item.badge}
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-4 border-t border-white/20 bg-black space-y-3"
        >
          <button
            onClick={onLogout}
            className="w-full px-4 py-3 bg-red-500/10 hover:bg-red-500/15 text-red-300 hover:text-red-200 font-bold rounded-xl transition-all flex items-center justify-center gap-2 border border-red-500/40 group"
          >
            <LogOut className="w-5 h-5 group-hover:rotate-180 transition-transform" />
            Logout
          </button>
          <div className="text-xs text-white/50 text-center pt-2 border-t border-white/10">
            <p>v1.0 Professional</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Mobile Sidebar Toggle */}
      {/* Sidebar toggle button removed: sidebar always open */}

      {/* Main Content with TopNav always visible */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav />
        {/* 3-dot menu button (always visible on mobile, hidden if sidebar open) */}
        {/* Sidebar always open, menu button never shown */}
        <div className="flex-1 overflow-y-auto p-6 md:p-7 bg-gradient-to-br from-black via-[#030303] to-black" style={{ minHeight: 0 }}>
          {activeTab === 'messages' && renderMessagesSection()}
          {activeTab === 'overview' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 className="font-display text-4xl text-white mb-10 tracking-[-0.01em]">Dashboard Overview</h2>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

              </div>
              {/* Info Cards */}
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-black/50 border border-white/20 rounded-xl p-8 hover:border-amber-300/50 transition-all group"
                >
                  <h3 className="text-lg font-bold mb-6 flex items-center gap-2 transition-all text-amber-100">
                    <CheckCircle className="w-5 h-5 text-amber-200" />
                    Quick Features
                  </h3>
                  <ul className="space-y-3 text-white/80">

                  </ul>
                </motion.div>
                {/* Editable System Information */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-black/50 border border-white/20 rounded-xl p-8 hover:border-amber-300/50 transition-all"
                >
                  <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-amber-100">
                    <Settings className="w-5 h-5 text-amber-200" />
                    System Information
                  </h3>
                  <div className="space-y-4 text-white/85">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm w-24">Website:</span>
                      <input
                        type="text"
                        value={siteTitle}
                        onChange={e => setSiteTitle(e.target.value)}
                        className="flex-1 bg-black border border-white/20 rounded-lg p-2 text-white focus:border-amber-300/60 outline-none transition"
                      />
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm w-24">Email:</span>
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="flex-1 bg-black border border-white/20 rounded-lg p-2 text-white focus:border-amber-300/60 outline-none transition"
                      />
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm w-24">Phone:</span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        className="flex-1 bg-black border border-white/20 rounded-lg p-2 text-white focus:border-amber-300/60 outline-none transition"
                      />
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-white/10 mt-4">
                      <span className="text-xs text-white/50">Updated:</span>
                      <span className="text-xs text-white/70">{new Date().toLocaleDateString()}</span>
                    </div>
                    <button
                      onClick={saveSystemInfo}
                      className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all flex items-center justify-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      Save System Info
                    </button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {activeTab === 'site-content' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 className="font-display text-4xl text-white mb-10 tracking-[-0.01em]">Site Content Management</h2>
              <div className="sticky top-3 z-20 mb-6 p-3 rounded-2xl border border-white/20 bg-black/80 backdrop-blur flex items-center justify-between gap-3">
                <span className="text-xs uppercase tracking-[0.14em] text-white/70">Quick Actions</span>
                <button
                  onClick={saveSiteContent}
                  className="px-4 py-2 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save All Content
                </button>
              </div>
              {saveMessage && (
                <div className="p-4 bg-amber-200/10 border border-amber-300/40 text-amber-100 rounded-xl mb-6 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-amber-200" />
                  {saveMessage}
                </div>
              )}
              
              {/* Site Settings */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-black/50 border border-white/20 rounded-xl p-5">
                  <h3 className="text-lg font-bold text-white mb-4">Website Title</h3>
                  <input
                    type="text"
                    value={siteTitle}
                    onChange={(e) => setSiteTitle(e.target.value)}
                    className="w-full bg-black border border-white/20 rounded-lg p-3 text-white mb-4 focus:border-amber-300/60 outline-none transition"
                  />
                  <button
                    onClick={() => handleSave('siteTitle', siteTitle, 'Site Title')}
                    className="w-full px-4 py-2 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save
                  </button>
                </div>

                <div className="bg-black/50 border border-white/20 rounded-xl p-5">
                  <h3 className="text-lg font-bold text-white mb-4">Website Description</h3>
                  <input
                    type="text"
                    value={siteDescription}
                    onChange={(e) => setSiteDescription(e.target.value)}
                    className="w-full bg-black border border-white/20 rounded-lg p-3 text-white mb-4 focus:border-amber-300/60 outline-none transition"
                  />
                  <button
                    onClick={() => handleSave('siteDescription', siteDescription, 'Site Description')}
                    className="w-full px-4 py-2 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save
                  </button>
                </div>
              </div>

              {/* Hero Section */}
              <div className="bg-black/50 border border-white/20 rounded-xl p-5 mb-6">
                <h3 className="text-lg font-bold text-white mb-6 pb-4 border-b border-charcoal-700">Hero Section</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-slate-300 mb-2 font-semibold">Title</label>
                    <input
                      type="text"
                      value={heroTitle}
                      onChange={(e) => setHeroTitle(e.target.value)}
                      className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:border-amber-300/60 outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-2 font-semibold">Subtitle</label>
                    <textarea
                      value={heroSubtitle}
                      onChange={(e) => setHeroSubtitle(e.target.value)}
                      rows={3}
                      className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:border-amber-300/60 outline-none transition"
                    />
                  </div>
                  <button
                    onClick={saveSiteContent}
                    className="w-full px-4 py-3 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save Hero Section
                  </button>
                </div>
              </div>

              {/* About Section */}
              <div className="bg-black/50 border border-white/20 rounded-xl p-5">
                <h3 className="text-lg font-bold text-white mb-6 pb-4 border-b border-charcoal-700">About Section</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-slate-300 mb-2 font-semibold">First Paragraph</label>
                    <textarea
                      value={aboutText1}
                      onChange={(e) => setAboutText1(e.target.value)}
                      rows={3}
                      className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:border-amber-300/60 outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-2 font-semibold">Second Paragraph</label>
                    <textarea
                      value={aboutText2}
                      onChange={(e) => setAboutText2(e.target.value)}
                      rows={3}
                      className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:border-amber-300/60 outline-none transition"
                    />
                  </div>
                  <button
                    onClick={saveSiteContent}
                    className="w-full px-4 py-3 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save About Section
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'services' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="mb-8">
                <h2 className="font-display text-4xl text-white tracking-[-0.01em]">Services Management</h2>
              </div>
              <div className="sticky top-3 z-20 mb-6 p-3 rounded-2xl border border-white/20 bg-black/80 backdrop-blur flex items-center justify-between gap-3">
                <span className="text-xs uppercase tracking-[0.14em] text-white/70">Quick Actions</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={addService}
                    className="flex items-center gap-2 px-4 py-2 bg-black border border-amber-300/50 text-amber-100 font-semibold rounded-full transition-all hover:bg-amber-200/10"
                  >
                    <Plus className="w-4 h-4" />
                    Add Service
                  </button>
                  <button
                    onClick={saveServices}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all"
                  >
                    <Save className="w-4 h-4" />
                    Save All
                  </button>
                </div>
              </div>
              <div className="hidden">
                <button
                  onClick={addService}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all"
                >
                  <Plus className="w-5 h-5" />
                  Add Service
                </button>
              </div>
              {saveMessage && (
                <div className="p-4 bg-amber-200/10 border border-amber-300/40 text-amber-100 rounded-xl mb-6 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-amber-200" />
                  {saveMessage}
                </div>
              )}
              
              <div className="space-y-6">
                {services.map((service, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-black/50 border border-white/20 rounded-xl p-5 hover:border-amber-300/50 transition-all"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm text-slate-300 mb-2 font-semibold">Title</label>
                        <input
                          type="text"
                          value={service.title}
                          onChange={(e) => {
                            const updated = [...services];
                            updated[idx].title = e.target.value;
                            setServices(updated);
                          }}
                          className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:border-amber-300/60 outline-none transition"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-slate-300 mb-2 font-semibold">Icon (Lucide name)</label>
                        <input
                          type="text"
                          value={service.icon}
                          onChange={(e) => {
                            const updated = [...services];
                            updated[idx].icon = e.target.value;
                            setServices(updated);
                          }}
                          placeholder="ShoppingCart, Palette, Cpu"
                          className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:border-amber-300/60 outline-none transition text-sm"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm text-slate-300 mb-2 font-semibold">Description</label>
                        <textarea
                          value={service.description}
                          onChange={(e) => {
                            const updated = [...services];
                            updated[idx].description = e.target.value;
                            setServices(updated);
                          }}
                          rows={3}
                          className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:border-amber-300/60 outline-none transition"
                        />
                      </div>
                      <div className="md:col-span-2 flex gap-3">
                        <button
                          onClick={saveServices}
                          className="flex-1 px-4 py-2 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all flex items-center justify-center gap-2"
                        >
                          <Save className="w-4 h-4" />
                          Save Service
                        </button>
                        <button
                          onClick={() => deleteService(idx)}
                          className="flex-1 px-4 py-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 font-bold rounded-lg transition-all flex items-center justify-center gap-2 border border-red-600/30"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'projects' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="mb-8">
                <h2 className="font-display text-4xl text-white tracking-[-0.01em]">Projects Management</h2>
              </div>
              <div className="sticky top-3 z-20 mb-6 p-3 rounded-2xl border border-white/20 bg-black/80 backdrop-blur flex items-center justify-between gap-3">
                <span className="text-xs uppercase tracking-[0.14em] text-white/70">Quick Actions</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={addProject}
                    className="flex items-center gap-2 px-4 py-2 bg-black border border-amber-300/50 text-amber-100 font-semibold rounded-full transition-all hover:bg-amber-200/10"
                  >
                    <Plus className="w-4 h-4" />
                    Add Project
                  </button>
                  <button
                    onClick={saveProjects}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all"
                  >
                    <Save className="w-4 h-4" />
                    Save All
                  </button>
                </div>
              </div>
              <div className="hidden">
                <button
                  onClick={addProject}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all"
                >
                  <Plus className="w-5 h-5" />
                  Add Project
                </button>
              </div>
              {saveMessage && (
                <div className="p-4 bg-amber-200/10 border border-amber-300/40 text-amber-100 rounded-xl mb-6 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-amber-200" />
                  {saveMessage}
                </div>
              )}
              
              <div className="space-y-6">
                {projects.map((project, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-black/50 border border-white/20 rounded-xl p-5 hover:border-amber-300/50 transition-all"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm text-slate-300 mb-2 font-semibold">Title</label>
                        <input
                          type="text"
                          value={project.title}
                          onChange={(e) => {
                            const updated = [...projects];
                            updated[idx].title = e.target.value;
                            setProjects(updated);
                          }}
                          className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:border-amber-300/60 outline-none transition"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-slate-300 mb-2 font-semibold">Category</label>
                        <input
                          type="text"
                          value={project.category}
                          onChange={(e) => {
                            const updated = [...projects];
                            updated[idx].category = e.target.value;
                            setProjects(updated);
                          }}
                          className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:border-amber-300/60 outline-none transition"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm text-slate-300 mb-2 font-semibold">Image URL</label>
                        <input
                          type="url"
                          value={project.image}
                          onChange={(e) => {
                            const updated = [...projects];
                            updated[idx].image = e.target.value;
                            setProjects(updated);
                          }}
                          className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:border-amber-300/60 outline-none transition text-sm"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm text-slate-300 mb-2 font-semibold">Description</label>
                        <textarea
                          value={project.description}
                          onChange={(e) => {
                            const updated = [...projects];
                            updated[idx].description = e.target.value;
                            setProjects(updated);
                          }}
                          rows={3}
                          className="w-full bg-black border border-white/20 rounded-lg p-3 text-white focus:border-amber-300/60 outline-none transition"
                        />
                      </div>
                      <div className="md:col-span-2 flex gap-3">
                        <button
                          onClick={saveProjects}
                          className="flex-1 px-4 py-2 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all flex items-center justify-center gap-2"
                        >
                          <Save className="w-4 h-4" />
                          Save Project
                        </button>
                        <button
                          onClick={() => deleteProject(idx)}
                          className="flex-1 px-4 py-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 font-bold rounded-lg transition-all flex items-center justify-center gap-2 border border-red-600/30"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'contact' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 className="font-display text-4xl text-white mb-10 tracking-[-0.01em]">Contact & Support Management</h2>
              <div className="sticky top-3 z-20 mb-6 p-3 rounded-2xl border border-white/20 bg-black/80 backdrop-blur flex items-center justify-between gap-3">
                <span className="text-xs uppercase tracking-[0.14em] text-white/70">Quick Actions</span>
                <button
                  onClick={saveContactSupport}
                  className="px-4 py-2 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save All Contact
                </button>
              </div>
              {saveMessage && (
                <div className="p-4 bg-amber-200/10 border border-amber-300/40 text-amber-100 rounded-xl mb-6 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-amber-200" />
                  {saveMessage}
                </div>
              )}
              
              <div className="grid md:grid-cols-2 gap-6">
                {/* Email */}
                <div className="bg-black/50 border border-white/20 rounded-xl p-5 hover:border-amber-300/50 transition-all">
                  <div className="flex items-center gap-3 mb-6">
                    <Mail className="w-6 h-6 text-amber-200" />
                    <h3 className="text-lg font-bold text-white">Email Address</h3>
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-black border border-white/20 rounded-lg p-3 text-white mb-4 focus:border-amber-300/60 outline-none transition"
                    placeholder="contact@handstech.com"
                  />
                  <button
                    onClick={() => handleSave('contactEmail', email, 'Email')}
                    className="w-full px-4 py-2 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save Email
                  </button>
                </div>

                {/* Phone */}
                <div className="bg-black/50 border border-white/20 rounded-xl p-5 hover:border-amber-300/50 transition-all">
                  <div className="flex items-center gap-3 mb-6">
                    <Phone className="w-6 h-6 text-amber-200" />
                    <h3 className="text-lg font-bold text-white">Phone Number</h3>
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-black border border-white/20 rounded-lg p-3 text-white mb-4 focus:border-amber-300/60 outline-none transition"
                    placeholder="+1-555-0123"
                  />
                  <button
                    onClick={() => handleSave('contactPhone', phone, 'Phone')}
                    className="w-full px-4 py-2 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save Phone
                  </button>
                </div>

                {/* WhatsApp */}
                <div className="bg-black/50 border border-white/20 rounded-xl p-5 hover:border-amber-300/50 transition-all">
                  <div className="flex items-center gap-3 mb-6">
                    <MessageCircle className="w-6 h-6 text-amber-200" />
                    <h3 className="text-lg font-bold text-white">WhatsApp Link</h3>
                  </div>
                  <input
                    type="url"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full bg-black border border-white/20 rounded-lg p-3 text-white mb-3 focus:border-amber-300/60 outline-none transition text-sm"
                    placeholder="https://wa.me/1234567890"
                  />
                  <p className="text-xs text-slate-500 mb-4">Format: https://wa.me/[phone_number]</p>
                  <button
                    onClick={() => handleSave('whatsappLink', whatsapp, 'WhatsApp')}
                    className="w-full px-4 py-2 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save WhatsApp
                  </button>
                </div>

                {/* Zoom */}
                <div className="bg-black/50 border border-white/20 rounded-xl p-5 hover:border-amber-300/50 transition-all">
                  <div className="flex items-center gap-3 mb-6">
                    <Video className="w-6 h-6 text-amber-200" />
                    <h3 className="text-lg font-bold text-white">Zoom Meeting Link</h3>
                  </div>
                  <input
                    type="url"
                    value={zoomUrl}
                    onChange={(e) => setZoomUrl(e.target.value)}
                    className="w-full bg-black border border-white/20 rounded-lg p-3 text-white mb-3 focus:border-amber-300/60 outline-none transition text-sm"
                    placeholder="https://zoom.us/my/yourname"
                  />
                  <p className="text-xs text-slate-500 mb-4">Your personal Zoom meeting link</p>
                  <button
                    onClick={() => handleSave('zoomUrl', zoomUrl, 'Zoom')}
                    className="w-full px-4 py-2 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save Zoom
                  </button>
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
};

// --- Public Components ---
const Navbar = ({ onNavigate }: { onNavigate: (id: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [siteTitle] = useState(localStorage.getItem('siteTitle') || 'Handstech');

  return (
    <nav className="bg-black/95 backdrop-blur-xl border-b border-white/20 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-6 flex justify-between items-center">
        <button onClick={() => onNavigate('home')} className="flex items-center gap-3 group">
          <span className="w-9 h-9 rounded-full border border-amber-300/40 flex items-center justify-center text-amber-200 text-xs tracking-[0.25em]">H</span>
          <span className="text-2xl md:text-3xl font-display font-semibold text-white tracking-[0.03em] group-hover:text-amber-100 transition">{siteTitle}</span>
        </button>
        <div className="hidden md:flex space-x-8 items-center">
          <button onClick={() => onNavigate('home')} className="text-white/80 hover:text-white transition text-sm uppercase tracking-[0.15em]">Home</button>
          <button onClick={() => onNavigate('about')} className="text-white/80 hover:text-white transition text-sm uppercase tracking-[0.15em]">About</button>
          <button onClick={() => onNavigate('services')} className="text-white/80 hover:text-white transition text-sm uppercase tracking-[0.15em]">Services</button>
          <button onClick={() => onNavigate('portfolio')} className="text-white/80 hover:text-white transition text-sm uppercase tracking-[0.15em]">Projects</button>
          <button onClick={() => onNavigate('support')} className="text-white/80 hover:text-white transition text-sm uppercase tracking-[0.15em]">Support</button>
          <a href="/admin" className="px-5 py-2.5 border border-amber-300/40 text-amber-100 rounded-full text-sm uppercase tracking-[0.15em] hover:bg-amber-300/10 transition">Admin</a>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2">
          {isOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
        </button>
      </div>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black border-t border-white/20 p-6 space-y-4"
        >
          <button onClick={() => { onNavigate('home'); setIsOpen(false); }} className="block w-full text-left p-3 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition">Home</button>
          <button onClick={() => { onNavigate('about'); setIsOpen(false); }} className="block w-full text-left p-3 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition">About</button>
          <button onClick={() => { onNavigate('services'); setIsOpen(false); }} className="block w-full text-left p-3 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition">Services</button>
          <button onClick={() => { onNavigate('portfolio'); setIsOpen(false); }} className="block w-full text-left p-3 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition">Projects</button>
          <button onClick={() => { onNavigate('support'); setIsOpen(false); }} className="block w-full text-left p-3 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition">Support</button>
          <a href="/admin" className="block w-full text-left p-3 border border-amber-300/40 text-amber-100 rounded-lg font-medium">Admin</a>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = ({ onNavigate }: { onNavigate: (id: string) => void }) => {
  const [heroTitle] = useState(localStorage.getItem('heroTitle') || 'Digital Solutions for Your Business');
  const [heroSubtitle] = useState(localStorage.getItem('heroSubtitle') || 'We create beautiful, functional websites and management systems that transform your vision into reality.');

  return (
    <section id="home" className="relative py-36 md:py-48 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-[#030303] to-black" />
      <div className="absolute inset-0 -z-10 opacity-40 [background:radial-gradient(circle_at_20%_20%,rgba(251,191,36,.24),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,.18),transparent_28%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_95%)]" />

      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <span className="inline-block mb-8 px-5 py-2 rounded-full border border-amber-300/35 text-amber-100 text-xs md:text-sm uppercase tracking-[0.22em]">
            Bespoke Digital Craftsmanship
          </span>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white leading-[1.02] tracking-[-0.01em] mb-10">
            {heroTitle}
          </h1>

          <p className="text-lg md:text-2xl text-white/90 max-w-3xl mx-auto leading-[1.8] mb-14">
            {heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button
              onClick={() => onNavigate('portfolio')}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold hover:brightness-105 transition-all shadow-xl shadow-amber-200/30 flex items-center gap-3"
            >
              View Signature Work <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 rounded-full border border-white/30 text-white font-semibold hover:bg-white/5 transition-all"
            >
              Book a Consultation
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
            <div className="rounded-2xl border border-white/20 bg-black/50 p-7">
              <p className="text-3xl font-display text-amber-200">50+</p>
              <p className="text-white/70 text-sm uppercase tracking-[0.15em] mt-2">Premium Projects</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-black/50 p-7">
              <p className="text-3xl font-display text-amber-200">100%</p>
              <p className="text-white/70 text-sm uppercase tracking-[0.15em] mt-2">Client Trust</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-black/50 p-7">
              <p className="text-3xl font-display text-amber-200">24/7</p>
              <p className="text-white/70 text-sm uppercase tracking-[0.15em] mt-2">Concierge Support</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  const [aboutText1] = useState(localStorage.getItem('aboutText1') || 'We are a team of passionate developers and designers dedicated to creating innovative digital solutions that help businesses succeed in the digital age.');
  const [aboutText2] = useState(localStorage.getItem('aboutText2') || 'With years of experience, we help businesses of all sizes transform their ideas into reality with cutting-edge technology and beautiful design.');
  const timeline = [
    { year: '2018', event: 'Handstech founded with a vision for digital innovation.' },
    { year: '2020', event: 'Launched our first SaaS product and grew our team.' },
    { year: '2022', event: 'Expanded globally, serving clients in 10+ countries.' },
    { year: '2025', event: 'Awarded for excellence in web solutions.' },
  ];
  const values = [
    { icon: <Sparkles className="w-6 h-6 text-amber-200" />, label: 'Innovation' },
    { icon: <TrendingUp className="w-6 h-6 text-amber-300" />, label: 'Growth' },
    { icon: <CheckCircle className="w-6 h-6 text-amber-100" />, label: 'Quality' },
    { icon: <Code className="w-6 h-6 text-amber-200" />, label: 'Expertise' },
  ];
  const team = [
    { name: 'Ava Smith', role: 'CEO', img: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { name: 'Liam Brown', role: 'Lead Developer', img: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { name: 'Sophia Lee', role: 'UI/UX Designer', img: 'https://randomuser.me/api/portraits/women/65.jpg' },
    { name: 'Noah Kim', role: 'Project Manager', img: 'https://randomuser.me/api/portraits/men/76.jpg' },
  ];

  return (
    <section id="about" className="py-36 bg-gradient-to-b from-black via-[#05070d] to-black">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <p className="text-amber-100/80 uppercase tracking-[0.24em] text-xs md:text-sm mb-4">Maison Handstech</p>
          <h2 className="font-display text-4xl md:text-6xl text-white tracking-[-0.01em] mb-6">Built with Precision, Styled with Purpose</h2>
          <p className="text-slate-300 max-w-3xl mx-auto text-lg leading-[1.85]">{aboutText1}</p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 mb-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-7 bg-black/50 border border-white/20 rounded-3xl p-8 md:p-10"
          >
            <h3 className="font-display text-3xl text-white mb-6 tracking-[-0.01em]">Luxury means clarity, confidence, and consistency</h3>
            <p className="text-slate-300 leading-[1.8] mb-4">{aboutText2}</p>
            <p className="text-slate-400 leading-[1.8]">We design calm interfaces, engineer robust systems, and deliver polished user experiences with measurable impact.</p>

            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="rounded-2xl bg-charcoal-900/70 border border-white/10 px-4 py-5 text-center">
                <p className="text-2xl md:text-3xl font-display text-amber-200">50+</p>
                <p className="text-slate-400 text-sm mt-1">Projects Delivered</p>
              </div>
              <div className="rounded-2xl bg-charcoal-900/70 border border-white/10 px-4 py-5 text-center">
                <p className="text-2xl md:text-3xl font-display text-amber-200">100%</p>
                <p className="text-slate-400 text-sm mt-1">Client Satisfaction</p>
              </div>
              <div className="rounded-2xl bg-charcoal-900/70 border border-white/10 px-4 py-5 text-center">
                <p className="text-2xl md:text-3xl font-display text-amber-200">24/7</p>
                <p className="text-slate-400 text-sm mt-1">Support Available</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:col-span-5 bg-black/50 border border-white/20 rounded-3xl p-8"
          >
            <h3 className="font-display text-3xl text-white mb-6 tracking-[-0.01em]">Core Values</h3>
            <div className="space-y-3 mb-8">
              {values.map((value, idx) => (
                <div key={idx} className="flex items-center gap-3 rounded-xl border border-white/20 bg-black/40 px-4 py-3">
                  {value.icon}
                  <span className="text-slate-200 font-medium">{value.label}</span>
                </div>
              ))}
            </div>

            <a href="#contact" className="inline-flex items-center justify-center w-full px-6 py-3 rounded-full border border-amber-300/40 text-amber-100 font-semibold hover:bg-amber-300/10 transition">
              Start Your Project
            </a>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="lg:col-span-7 bg-black/50 border border-white/20 rounded-3xl p-8"
          >
            <h3 className="font-display text-3xl text-white mb-6 tracking-[-0.01em]">Our Journey</h3>
            <div className="space-y-4">
              {timeline.map((item, idx) => (
                <div key={idx} className="grid md:grid-cols-[110px_1fr] gap-4 rounded-xl border border-white/20 bg-black/40 px-5 py-4">
                  <span className="text-amber-200 font-semibold text-lg">{item.year}</span>
                  <p className="text-slate-300">{item.event}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="lg:col-span-5"
          >
            <h3 className="font-display text-3xl text-white mb-5 tracking-[-0.01em]">Meet the Team</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {team.map((member, idx) => (
                <div key={idx} className="bg-black/50 border border-white/20 rounded-2xl p-4 text-center">
                  <img src={member.img} alt={member.name} className="w-16 h-16 rounded-full mx-auto mb-3 border-2 border-amber-300/30 object-cover" />
                  <p className="text-white font-semibold">{member.name}</p>
                  <p className="text-slate-400 text-sm">{member.role}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const [displayServices] = useState<any[]>(() => {
    const saved = localStorage.getItem('adminServices');
    return saved ? JSON.parse(saved) : SERVICES;
  });

  const getIcon = (iconName: any) => {
    if (React.isValidElement(iconName)) return iconName;
    const iconMap: { [key: string]: any } = {
      'ShoppingCart': <ShoppingCart className="w-12 h-12" />,
      'Palette': <Palette className="w-12 h-12" />,
      'Cpu': <Cpu className="w-12 h-12" />,
    };
    return iconMap[iconName] || <Cpu className="w-12 h-12" />;
  };

  const colors = ['text-amber-200', 'text-amber-100', 'text-amber-300'];

  return (
    <section id="services" className="py-32 bg-gradient-to-b from-black via-[#04060a] to-black">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="font-display text-4xl md:text-6xl text-white mb-16 text-center tracking-[-0.01em]"
        >
          Signature Services
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {displayServices.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative overflow-hidden p-8 rounded-3xl border border-white/20 bg-black/50 hover:bg-black/65 transition-all"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-300/50 to-transparent" />

              <div className="relative z-10 space-y-5">
                <div className={`text-4xl ${colors[idx % colors.length]}`}>
                  {getIcon(service.icon)}
                </div>
                <h3 className="font-display text-3xl text-white tracking-[-0.01em]">{service.title}</h3>
                <p className="text-white/85 leading-[1.8]">{service.description}</p>
                <button className="inline-flex items-center gap-2 text-amber-100 uppercase tracking-[0.15em] text-xs group-hover:translate-x-1 transition">
                  Learn More <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const [displayProjects] = useState<any[]>(() => {
    const saved = localStorage.getItem('adminProjects');
    return saved ? JSON.parse(saved) : PROJECTS;
  });

  const [activeTab, setActiveTab] = useState('All');
  const categories = ['All', ...Array.from(new Set(displayProjects.map((p) => p.category)))];

  return (
    <section id="portfolio" className="py-36 bg-gradient-to-b from-black via-[#05070c] to-black">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="font-display text-4xl md:text-6xl text-white mb-16 text-center tracking-[-0.01em]"
        >
          Curated Portfolio
        </motion.h2>
        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2 rounded-full text-sm uppercase tracking-[0.15em] border transition-all ${activeTab === cat ? 'bg-amber-200 text-charcoal-900 border-amber-200' : 'bg-transparent text-white/80 border-white/30 hover:text-white hover:border-amber-200/60'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayProjects.filter(p => activeTab === 'All' || p.category === activeTab).map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="bg-black/60 rounded-3xl overflow-hidden border border-white/20 group"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/85 via-charcoal-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <a
                    href={project.url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 bg-amber-200 text-charcoal-900 rounded-full font-semibold transition-all text-sm uppercase tracking-[0.1em]"
                  >
                    <ArrowRight className="w-5 h-5 inline-block mr-2" /> View Project
                  </a>
                </div>
                <span className="absolute top-5 left-5 px-3 py-1 text-[10px] font-semibold text-amber-100 rounded-full border border-amber-200/40 bg-black/40 z-20 tracking-[0.15em] uppercase">{project.category}</span>
              </div>
              <div className="p-8">
                <h3 className="font-display text-3xl text-white mb-3 tracking-[-0.01em]">{project.title}</h3>
                <p className="text-white/85 leading-[1.8] mb-5 text-base">{project.description}</p>
                <div className="flex items-center gap-2 mt-auto">
                  <span className="text-xs text-slate-400 font-semibold uppercase tracking-widest">Scale:</span>
                  <span className="text-xs font-semibold text-amber-200 uppercase tracking-[0.12em]">{project.size}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        {/* Call to Action */}
        <div className="text-center mt-16">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-block px-10 py-4 border border-amber-300/40 text-amber-100 rounded-full font-semibold uppercase tracking-[0.14em] text-sm hover:bg-amber-300/10 transition-all"
          >
            Commission Your Project
          </motion.a>
        </div>
      </div>
    </section>
  );
};

const Support = () => {
  const [whatsapp] = useState(localStorage.getItem('whatsappLink') || 'https://wa.me/1234567890');
  const [email] = useState(localStorage.getItem('contactEmail') || 'contact@handstech.com');
  const [zoomUrl] = useState(localStorage.getItem('zoomUrl') || 'https://zoom.us/my/handstech');

  const supportChannels = [
    {
      name: 'WhatsApp',
      link: whatsapp,
      icon: MessageCircle,
      iconColor: 'text-amber-200',
      description: 'Quick messages and instant support for all your queries'
    },
    {
      name: 'Email',
      link: `mailto:${email}`,
      icon: Mail,
      iconColor: 'text-amber-100',
      description: 'Professional inquiries and detailed project discussions'
    },
    {
      name: 'Zoom Meeting',
      link: zoomUrl,
      icon: Video,
      iconColor: 'text-amber-100',
      description: 'Schedule video consultations and presentations with our team'
    }
  ];

  return (
    <section id="support" className="py-32 bg-gradient-to-b from-black via-[#04060a] to-black">
      <div className="container mx-auto px-6">
        <motion.div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-6xl text-white mb-6 tracking-[-0.01em]"
          >
            Private Client Support
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-[1.85]"
          >
            Choose your preferred communication channel and connect with our team directly.
          </motion.p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {supportChannels.map((channel, idx) => {
            const Icon = channel.icon;
            return (
              <motion.a
                key={idx}
                href={channel.link}
                target={channel.name !== 'Email' ? '_blank' : undefined}
                rel={channel.name !== 'Email' ? 'noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="group border border-white/20 bg-black/50 rounded-2xl p-10 text-center transition-all cursor-pointer hover:bg-black/65"
              >
                <div className={`w-16 h-16 ${channel.iconColor} mx-auto mb-5`}>
                  <Icon className="w-16 h-16" />
                </div>

                <h3 className="font-display text-3xl text-white mb-3 tracking-[-0.01em]">{channel.name}</h3>
                <p className="text-white/85 mb-8 leading-[1.8] text-sm">{channel.description}</p>

                <div className="w-full px-6 py-3 border border-amber-300/40 text-amber-100 rounded-full text-xs font-semibold uppercase tracking-[0.15em] transition-all">
                  {channel.name === 'Email' ? 'Send Email' : channel.name === 'WhatsApp' ? 'Chat Now' : 'Join Meeting'}
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};


const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [showSuccess, setShowSuccess] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [email] = useState(localStorage.getItem('contactEmail') || 'contact@handstech.com');
  const [phone] = useState(localStorage.getItem('contactPhone') || '+1-555-0123');
  const [whatsapp] = useState(localStorage.getItem('whatsappLink') || 'https://wa.me/1234567890');

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      const messages = JSON.parse(localStorage.getItem('submittedMessages') || '[]');
      messages.push({ ...formData, id: Date.now(), timestamp: new Date().toLocaleString() });
      localStorage.setItem('submittedMessages', JSON.stringify(messages));
      window.dispatchEvent(new Event('storage')); // Force update for admin panel
      setFormData({ name: '', email: '', message: '' });
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
      setShowForm(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-black to-[#020202]">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="font-display text-4xl md:text-6xl text-white mb-12 text-center tracking-[-0.01em]"
        >
          Let’s Build Something Remarkable
        </motion.h2>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-stretch justify-center gap-8">
          {/* Quick Contact Cards */}
          <div className="flex-1 flex flex-col gap-6 w-full">
            <motion.a
              href={`mailto:${email}`}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-4 p-5 bg-black/50 border border-white/20 rounded-2xl text-white hover:bg-black/65 transition-all"
            >
              <Mail className="w-7 h-7 text-amber-200" />
              <span className="font-semibold">{email}</span>
            </motion.a>
            <motion.a
              href={`tel:${phone}`}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-4 p-5 bg-black/50 border border-white/20 rounded-2xl text-white hover:bg-black/65 transition-all"
            >
              <Phone className="w-7 h-7 text-amber-200" />
              <span className="font-semibold">{phone}</span>
            </motion.a>
            <motion.a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-4 p-5 bg-black/50 border border-white/20 rounded-2xl text-white hover:bg-black/65 transition-all"
            >
              <MessageCircle className="w-7 h-7 text-amber-200" />
              <span className="font-semibold">WhatsApp</span>
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => setShowForm((v) => !v)}
              className="flex items-center gap-4 p-5 bg-black/50 border border-amber-300/50 rounded-2xl text-amber-100 hover:bg-amber-200/12 transition-all font-semibold justify-center"
            >
              <MessageCircle className="w-7 h-7 text-amber-200" />
              <span>Send a Message</span>
            </motion.button>
          </div>
          {/* Form (collapsible) */}
          <AnimatePresence>
            {showForm && (
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                className="flex-1 w-full mt-8 md:mt-0 bg-black/50 p-6 rounded-2xl border border-white/20 transition-all"
                style={{ minWidth: 320 }}
              >
                {showSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 bg-green-500/20 border border-green-500/50 text-green-400 rounded-lg mb-6 flex items-center gap-2 text-center"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Thank you for your message! We appreciate you reaching out and will get back to you soon.
                  </motion.div>
                )}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-slate-300 mb-2 font-semibold">Your Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-charcoal-900 border border-white/10 rounded-lg p-3 text-white placeholder-slate-500 focus:border-amber-300/50 outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-2 font-semibold">Your Email</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-charcoal-900 border border-white/10 rounded-lg p-3 text-white placeholder-slate-500 focus:border-amber-300/50 outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-2 font-semibold">Your Message</label>
                    <textarea
                      placeholder="Tell us about your project..."
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-charcoal-900 border border-white/10 rounded-lg p-3 text-white placeholder-slate-500 focus:border-amber-300/50 outline-none transition resize-none"
                    />
                  </div>
                  <button
                    onClick={handleSubmit}
                    className="w-full px-6 py-3 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all text-base"
                  >
                    Send Message
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

// --- Quick Message Button ---

const QuickMessageButton = () => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [success, setSuccess] = useState(false);

  const handleSend = () => {
    if (form.name && form.email && form.message) {
      const messages = JSON.parse(localStorage.getItem('submittedMessages') || '[]');
      messages.push({ ...form, id: Date.now(), timestamp: new Date().toLocaleString() });
      localStorage.setItem('submittedMessages', JSON.stringify(messages));
      window.dispatchEvent(new Event('storage'));
      window.dispatchEvent(new Event('message-sent'));
      setForm({ name: '', email: '', message: '' });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
      setOpen(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-8 right-8 z-50 p-4 bg-black border border-amber-300/50 text-amber-100 rounded-full shadow-lg hover:scale-105 transition-all flex items-center gap-2"
        aria-label="Quick Message"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="hidden md:inline font-bold">Message Us</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-black border border-white/20 rounded-2xl p-8 w-full max-w-md relative"
              onClick={e => e.stopPropagation()}
            >
              <button onClick={() => setOpen(false)} className="absolute top-3 right-3 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
              <h2 className="font-display text-3xl text-white mb-6 tracking-[-0.01em] flex items-center gap-2"><MessageCircle className="w-6 h-6 text-amber-200" />Quick Message</h2>
              {success && (
                <div className="p-3 bg-green-500/20 border border-green-500/50 text-green-400 rounded-lg mb-4 flex items-center gap-2 text-center">
                  <CheckCircle className="w-5 h-5" />
                  Thank you for your message! We appreciate you reaching out and will get back to you soon.
                </div>
              )}
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-charcoal-800 border border-white/10 rounded-lg p-3 text-white placeholder-slate-500 focus:border-amber-300/50 outline-none transition"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-charcoal-800 border border-white/10 rounded-lg p-3 text-white placeholder-slate-500 focus:border-amber-300/50 outline-none transition"
                />
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-charcoal-800 border border-white/10 rounded-lg p-3 text-white placeholder-slate-500 focus:border-amber-300/50 outline-none transition resize-none"
                />
                <button
                  onClick={handleSend}
                  className="w-full px-6 py-3 bg-gradient-to-r from-amber-100 to-amber-300 text-charcoal-900 font-semibold rounded-full transition-all text-base"
                >
                  Send Message
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Footer = () => (
  <footer className="bg-gradient-to-b from-black to-[#020202] border-t border-white/20 py-20">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-10 mb-12 pb-12 border-b border-white/20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }}
          className="group"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full border border-amber-300/40 flex items-center justify-center text-amber-200 text-xs">H</div>
            <h3 className="font-display text-2xl text-white">Handstech</h3>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-all">Digital solutions for modern businesses. Transforming ideas into reality with cutting-edge technology.</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-amber-100 to-amber-300 rounded-full" />
            Services
          </h3>
          <ul className="space-y-3">
            <li><a href="#services" className="text-slate-400 hover:text-amber-100 hover:translate-x-1 transition-all inline-block">E-Commerce Solutions</a></li>
            <li><a href="#services" className="text-slate-400 hover:text-amber-100 hover:translate-x-1 transition-all inline-block">Portfolio Design</a></li>
            <li><a href="#services" className="text-slate-400 hover:text-amber-100 hover:translate-x-1 transition-all inline-block">Management Systems</a></li>
          </ul>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-amber-100 to-amber-300 rounded-full" />
            Company
          </h3>
          <ul className="space-y-3">
            <li><a href="#about" className="text-slate-400 hover:text-amber-100 hover:translate-x-1 transition-all inline-block">About Us</a></li>
            <li><a href="#portfolio" className="text-slate-400 hover:text-amber-100 hover:translate-x-1 transition-all inline-block">Projects</a></li>
            <li><a href="#support" className="text-slate-400 hover:text-amber-100 hover:translate-x-1 transition-all inline-block">Contact</a></li>
          </ul>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-amber-100 to-amber-300 rounded-full" />
            Legal
          </h3>
          <ul className="space-y-3">
            <li><a href="#" className="text-slate-400 hover:text-amber-100 hover:translate-x-1 transition-all inline-block">Privacy Policy</a></li>
            <li><a href="#" className="text-slate-400 hover:text-amber-100 hover:translate-x-1 transition-all inline-block">Terms of Service</a></li>
            <li><a href="#support" className="text-slate-400 hover:text-amber-100 hover:translate-x-1 transition-all inline-block">Contact Us</a></li>
          </ul>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-center"
      >
        <div className="inline-block mb-4 p-4 bg-black/40 border border-white/20 rounded-2xl">
          <p className="text-slate-400 text-sm">Ready to start your project?</p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="#support"
            className="inline-block mt-2 px-6 py-2 border border-amber-300/40 text-amber-100 rounded-full font-semibold text-xs uppercase tracking-[0.14em]"
          >
            Get in Touch
          </motion.a>
        </div>
        <p className="text-slate-500 text-sm">&copy; 2026 Handstech. All rights reserved. | Crafted for premium digital experiences</p>
      </motion.div>
    </div>
  </footer>
);

// --- Main App ---
const App = () => {
  const [page, setPage] = useState<'main' | 'admin-login' | 'admin'>(() => {
    const path = window.location.pathname;
    if (path === '/admin' || path.startsWith('/admin/')) {
      if (localStorage.getItem('adminLoggedIn') === 'true') {
        return 'admin';
      }
      return 'admin-login';
    }
    return 'main';
  });

  useEffect(() => {


  }, []);

  useEffect(() => {
    fetch('/content.json')
      .then((res) => res.json())
      .then((data) => {
        if (data.services && Array.isArray(data.services)) {
          SERVICES.splice(0, SERVICES.length, ...data.services);
        }
        if (data.projects && Array.isArray(data.projects)) {
          PROJECTS.splice(0, PROJECTS.length, ...data.projects);
        }
        if (data.products && Array.isArray(data.products)) {
          PRODUCTS.splice(0, PRODUCTS.length, ...data.products);
        }
      })
      .catch(() => {});
  }, []);

  const scrollToSection = (id: string) => {
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    window.location.href = '/';
  };

  const handleAdminLogin = () => {
    setPage('admin');
  };

  return (
    <>
      {page === 'main' && (
        <div style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-secondary)' }}>
          <Navbar onNavigate={scrollToSection} />
          <Hero onNavigate={scrollToSection} />
          <About />
          <Services />
          <Portfolio />
          <Support />
          <Contact />
          <Footer />
          <QuickMessageButton />
        </div>
      )}
      {page === 'admin-login' && <AdminLogin onLogin={handleAdminLogin} />}
      {page === 'admin' && <AdminDashboard onLogout={handleLogout} />}
    </>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
