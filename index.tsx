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
    <div className="flex items-center justify-center min-h-screen bg-charcoal-900 text-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-charcoal-800 border border-charcoal-700 rounded-2xl p-8 w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-white mb-6 text-center">Admin Login</h1>
        {error && <div className="text-red-500 mb-4 text-center">{error}</div>}
        <input
          type="password"
          placeholder="Enter admin password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
          className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white mb-4"
        />
        <button
          onClick={handleLogin}
          className="w-full px-4 py-3 bg-electric-blue hover:bg-opacity-90 text-white font-bold rounded-lg transition-all"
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
    <div className="w-full flex items-center justify-between px-6 py-3 bg-gradient-to-r from-charcoal-900 via-charcoal-800 to-charcoal-900 border-b border-charcoal-700/50 sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setActiveTab('overview')}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-electric-blue to-orange-500 text-white rounded-lg font-bold shadow hover:shadow-lg transition-all"
        >
          <HomeIcon className="w-5 h-5" />
          Main Menu
        </button>
        <span className="ml-4 text-slate-400 text-sm font-semibold">{menuItems.find(m => m.id === activeTab)?.label}</span>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={onLogout}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 to-orange-500 text-white rounded-lg font-bold shadow hover:shadow-lg transition-all"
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
      <h2 className="text-4xl font-bold mb-10 flex items-center gap-2" style={{ color: 'var(--color-accent)' }}><MessageCircle className="w-8 h-8" style={{ color: 'var(--color-accent)' }} />Messages</h2>
      {messages.length === 0 ? (
        <div className="p-6 border border-charcoal-700 rounded-xl text-center" style={{ backgroundColor: 'var(--color-secondary)', color: 'var(--color-primary)' }}>No messages yet.</div>
      ) : (
        <div className="space-y-6">
          {messages.slice().reverse().map((msg: any, idx: number) => (
            <motion.div
              key={msg.id || idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="border rounded-xl p-6 transition-all relative" style={{ backgroundColor: 'var(--color-secondary)', color: 'var(--color-primary)', borderColor: 'var(--color-accent)' }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-lg font-bold" style={{ color: 'var(--color-accent)' }}>{msg.name}</span>
                <span className="text-xs ml-auto" style={{ color: 'var(--color-secondary)' }}>{msg.timestamp}</span>
                <button
                  onClick={() => handleDeleteMessage(msg.id)}
                  className="ml-4 px-2 py-1 text-xs bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded transition-all font-bold border border-red-600/30 hover:border-red-600/50"
                  title="Delete message"
                >
                  <Trash2 className="w-4 h-4 inline" /> Delete
                </button>
              </div>
              <div className="mb-2" style={{ color: 'var(--color-secondary)' }}><span className="font-semibold">Email:</span> {msg.email}</div>
              <div className="text-slate-200 whitespace-pre-line">{msg.message}</div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );


  return (
    <div className="flex h-screen bg-charcoal-900 overflow-hidden">
      {/* Sidebar Overlay */}
      <AnimatePresence>
        {/* Sidebar always open, overlay never shown */}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed md:static w-64 h-full bg-gradient-to-b from-charcoal-800 via-charcoal-800 to-charcoal-900 border-r border-charcoal-700/50 flex flex-col z-40 shadow-2xl"
      >
        {/* Sidebar Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-6 border-b border-charcoal-700/50 bg-gradient-to-r from-charcoal-700/20 to-transparent"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-electric-blue to-orange-500 rounded-lg flex items-center justify-center">
              <Code className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-electric-blue to-orange-500 bg-clip-text text-transparent">Admin</h1>
              <p className="text-xs text-slate-500 mt-0.5">Control Panel</p>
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
                    ? 'bg-gradient-to-r from-electric-blue to-orange-500 text-white shadow-lg shadow-electric-blue/30'
                    : 'text-slate-400 hover:text-white hover:bg-charcoal-700/50'
                }`}
              >
                {activeTab !== item.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-electric-blue/0 to-orange-500/0 group-hover:from-electric-blue/10 group-hover:to-orange-500/10 transition-all" />
                )}
                <Icon className="w-5 h-5 flex-shrink-0 relative z-10" />
                <span className="font-medium relative z-10 flex-1">{item.label}</span>
                {item.badge && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className={`px-2 py-1 text-xs font-bold rounded-full ${
                      activeTab === item.id
                        ? 'bg-white/20 text-white'
                        : 'bg-electric-blue/20 text-electric-blue'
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
          className="p-4 border-t border-charcoal-700/50 bg-gradient-to-r from-charcoal-700/20 to-transparent space-y-3"
        >
          <button
            onClick={onLogout}
            className="w-full px-4 py-3 bg-gradient-to-r from-red-600/20 to-red-500/10 hover:from-red-600/40 hover:to-red-500/20 text-red-400 hover:text-red-300 font-bold rounded-xl transition-all flex items-center justify-center gap-2 border border-red-600/30 hover:border-red-600/50 group"
          >
            <LogOut className="w-5 h-5 group-hover:rotate-180 transition-transform" />
            Logout
          </button>
          <div className="text-xs text-slate-500 text-center pt-2 border-t border-charcoal-700/50">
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
        <div className="flex-1 overflow-y-auto p-8 md:p-10 bg-gradient-to-br from-charcoal-900 via-charcoal-800 to-charcoal-900" style={{ minHeight: 0 }}>
          {activeTab === 'messages' && renderMessagesSection()}
          {activeTab === 'overview' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 className="text-4xl font-bold mb-10" style={{ color: 'var(--color-accent)' }}>Dashboard Overview</h2>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

              </div>
              {/* Info Cards */}
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-gradient-to-br from-charcoal-800 to-charcoal-700/50 border border-charcoal-700 rounded-xl p-8 hover:border-electric-blue/30 transition-all group"
                >
                  <h3 className="text-lg font-bold mb-6 flex items-center gap-2 transition-all" style={{ color: 'var(--color-accent)' }}>
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    Quick Features
                  </h3>
                  <ul className="space-y-3" style={{ color: 'var(--color-secondary)' }}>

                  </ul>
                </motion.div>
                {/* Editable System Information */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-gradient-to-br from-charcoal-800 to-charcoal-700/50 border border-charcoal-700 rounded-xl p-8 hover:border-electric-blue/30 transition-all"
                >
                  <h3 className="text-lg font-bold mb-6 flex items-center gap-2" style={{ color: 'var(--color-accent)' }}>
                    <Settings className="w-5 h-5 text-purple-400" />
                    System Information
                  </h3>
                  <div className="space-y-4" style={{ color: 'var(--color-secondary)' }}>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm w-24">Website:</span>
                      <input
                        type="text"
                        value={siteTitle}
                        onChange={e => setSiteTitle(e.target.value)}
                        className="flex-1 bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-white focus:border-electric-blue outline-none transition"
                      />
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm w-24">Email:</span>
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="flex-1 bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-white focus:border-electric-blue outline-none transition"
                      />
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm w-24">Phone:</span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        className="flex-1 bg-charcoal-900 border border-charcoal-700 rounded-lg p-2 text-white focus:border-electric-blue outline-none transition"
                      />
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-charcoal-700 mt-4">
                      <span className="text-xs text-slate-500">Updated:</span>
                      <span className="text-xs text-slate-400">{new Date().toLocaleDateString()}</span>
                    </div>
                    <button
                      onClick={() => {
                        localStorage.setItem('siteTitle', siteTitle);
                        localStorage.setItem('contactEmail', email);
                        localStorage.setItem('contactPhone', phone);
                        setSaveMessage('✅ System info saved!');
                        setTimeout(() => setSaveMessage(''), 2000);
                      }}
                      className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-electric-blue to-orange-500 hover:opacity-90 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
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
              <h2 className="text-4xl font-bold text-white mb-10">Site Content Management</h2>
              {saveMessage && (
                <div className="p-4 bg-green-500/20 border border-green-500/50 text-green-400 rounded-xl mb-6 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  {saveMessage}
                </div>
              )}
              
              {/* Site Settings */}
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-white mb-4">Website Title</h3>
                  <input
                    type="text"
                    value={siteTitle}
                    onChange={(e) => setSiteTitle(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white mb-4 focus:border-electric-blue outline-none transition"
                  />
                  <button
                    onClick={() => handleSave('siteTitle', siteTitle, 'Site Title')}
                    className="w-full px-4 py-2 bg-gradient-to-r from-electric-blue to-orange-500 hover:opacity-90 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save
                  </button>
                </div>

                <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-white mb-4">Website Description</h3>
                  <input
                    type="text"
                    value={siteDescription}
                    onChange={(e) => setSiteDescription(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white mb-4 focus:border-electric-blue outline-none transition"
                  />
                  <button
                    onClick={() => handleSave('siteDescription', siteDescription, 'Site Description')}
                    className="w-full px-4 py-2 bg-gradient-to-r from-electric-blue to-orange-500 hover:opacity-90 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save
                  </button>
                </div>
              </div>

              {/* Hero Section */}
              <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6 mb-8">
                <h3 className="text-lg font-bold text-white mb-6 pb-4 border-b border-charcoal-700">Hero Section</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-slate-300 mb-2 font-semibold">Title</label>
                    <input
                      type="text"
                      value={heroTitle}
                      onChange={(e) => setHeroTitle(e.target.value)}
                      className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white focus:border-electric-blue outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-2 font-semibold">Subtitle</label>
                    <textarea
                      value={heroSubtitle}
                      onChange={(e) => setHeroSubtitle(e.target.value)}
                      rows={3}
                      className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white focus:border-electric-blue outline-none transition"
                    />
                  </div>
                  <button
                    onClick={saveSiteContent}
                    className="w-full px-4 py-3 bg-gradient-to-r from-electric-blue to-orange-500 hover:opacity-90 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save Hero Section
                  </button>
                </div>
              </div>

              {/* About Section */}
              <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-6 pb-4 border-b border-charcoal-700">About Section</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-slate-300 mb-2 font-semibold">First Paragraph</label>
                    <textarea
                      value={aboutText1}
                      onChange={(e) => setAboutText1(e.target.value)}
                      rows={3}
                      className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white focus:border-electric-blue outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-2 font-semibold">Second Paragraph</label>
                    <textarea
                      value={aboutText2}
                      onChange={(e) => setAboutText2(e.target.value)}
                      rows={3}
                      className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white focus:border-electric-blue outline-none transition"
                    />
                  </div>
                  <button
                    onClick={saveSiteContent}
                    className="w-full px-4 py-3 bg-gradient-to-r from-electric-blue to-orange-500 hover:opacity-90 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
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
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-4xl font-bold text-white">Services Management</h2>
                <button
                  onClick={addService}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:opacity-90 text-white font-bold rounded-lg transition-all"
                >
                  <Plus className="w-5 h-5" />
                  Add Service
                </button>
              </div>
              {saveMessage && (
                <div className="p-4 bg-green-500/20 border border-green-500/50 text-green-400 rounded-xl mb-6 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  {saveMessage}
                </div>
              )}
              
              <div className="space-y-6">
                {services.map((service, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6 hover:border-electric-blue/30 transition-all"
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
                          className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white focus:border-electric-blue outline-none transition"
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
                          className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white focus:border-electric-blue outline-none transition text-sm"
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
                          className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white focus:border-electric-blue outline-none transition"
                        />
                      </div>
                      <div className="md:col-span-2 flex gap-3">
                        <button
                          onClick={saveServices}
                          className="flex-1 px-4 py-2 bg-gradient-to-r from-electric-blue to-orange-500 hover:opacity-90 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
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
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-4xl font-bold text-white">Projects Management</h2>
                <button
                  onClick={addProject}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:opacity-90 text-white font-bold rounded-lg transition-all"
                >
                  <Plus className="w-5 h-5" />
                  Add Project
                </button>
              </div>
              {saveMessage && (
                <div className="p-4 bg-green-500/20 border border-green-500/50 text-green-400 rounded-xl mb-6 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  {saveMessage}
                </div>
              )}
              
              <div className="space-y-6">
                {projects.map((project, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6 hover:border-electric-blue/30 transition-all"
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
                          className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white focus:border-electric-blue outline-none transition"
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
                          className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white focus:border-electric-blue outline-none transition"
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
                          className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white focus:border-electric-blue outline-none transition text-sm"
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
                          className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white focus:border-electric-blue outline-none transition"
                        />
                      </div>
                      <div className="md:col-span-2 flex gap-3">
                        <button
                          onClick={saveProjects}
                          className="flex-1 px-4 py-2 bg-gradient-to-r from-electric-blue to-orange-500 hover:opacity-90 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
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
              <h2 className="text-4xl font-bold text-white mb-10">Contact & Support Management</h2>
              {saveMessage && (
                <div className="p-4 bg-green-500/20 border border-green-500/50 text-green-400 rounded-xl mb-6 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  {saveMessage}
                </div>
              )}
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* Email */}
                <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6 hover:border-electric-blue/30 transition-all">
                  <div className="flex items-center gap-3 mb-6">
                    <Mail className="w-6 h-6 text-electric-blue" />
                    <h3 className="text-lg font-bold text-white">Email Address</h3>
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white mb-4 focus:border-electric-blue outline-none transition"
                    placeholder="contact@handstech.com"
                  />
                  <button
                    onClick={() => handleSave('contactEmail', email, 'Email')}
                    className="w-full px-4 py-2 bg-gradient-to-r from-electric-blue to-orange-500 hover:opacity-90 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save Email
                  </button>
                </div>

                {/* Phone */}
                <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6 hover:border-electric-blue/30 transition-all">
                  <div className="flex items-center gap-3 mb-6">
                    <Phone className="w-6 h-6 text-electric-blue" />
                    <h3 className="text-lg font-bold text-white">Phone Number</h3>
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white mb-4 focus:border-electric-blue outline-none transition"
                    placeholder="+1-555-0123"
                  />
                  <button
                    onClick={() => handleSave('contactPhone', phone, 'Phone')}
                    className="w-full px-4 py-2 bg-gradient-to-r from-electric-blue to-orange-500 hover:opacity-90 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save Phone
                  </button>
                </div>

                {/* WhatsApp */}
                <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6 hover:border-electric-blue/30 transition-all">
                  <div className="flex items-center gap-3 mb-6">
                    <MessageCircle className="w-6 h-6 text-electric-blue" />
                    <h3 className="text-lg font-bold text-white">WhatsApp Link</h3>
                  </div>
                  <input
                    type="url"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white mb-3 focus:border-electric-blue outline-none transition text-sm"
                    placeholder="https://wa.me/1234567890"
                  />
                  <p className="text-xs text-slate-500 mb-4">Format: https://wa.me/[phone_number]</p>
                  <button
                    onClick={() => handleSave('whatsappLink', whatsapp, 'WhatsApp')}
                    className="w-full px-4 py-2 bg-gradient-to-r from-electric-blue to-orange-500 hover:opacity-90 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save WhatsApp
                  </button>
                </div>

                {/* Zoom */}
                <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6 hover:border-electric-blue/30 transition-all">
                  <div className="flex items-center gap-3 mb-6">
                    <Video className="w-6 h-6 text-electric-blue" />
                    <h3 className="text-lg font-bold text-white">Zoom Meeting Link</h3>
                  </div>
                  <input
                    type="url"
                    value={zoomUrl}
                    onChange={(e) => setZoomUrl(e.target.value)}
                    className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white mb-3 focus:border-electric-blue outline-none transition text-sm"
                    placeholder="https://zoom.us/my/yourname"
                  />
                  <p className="text-xs text-slate-500 mb-4">Your personal Zoom meeting link</p>
                  <button
                    onClick={() => handleSave('zoomUrl', zoomUrl, 'Zoom')}
                    className="w-full px-4 py-2 bg-gradient-to-r from-electric-blue to-orange-500 hover:opacity-90 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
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
    <nav className="bg-charcoal-800/95 backdrop-blur border-b border-charcoal-700 sticky top-0 z-50 shadow-lg shadow-charcoal-900/30">
      <div className="container mx-auto px-6 py-5 flex justify-between items-center">
        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-electric-blue to-orange-500 bg-clip-text text-transparent">{siteTitle}</h1>
        <div className="hidden md:flex space-x-8 items-center">
          <button onClick={() => onNavigate('home')} className="text-slate-300 hover:text-white transition font-medium">Home</button>
          <button onClick={() => onNavigate('about')} className="text-slate-300 hover:text-white transition font-medium">About</button>
          <button onClick={() => onNavigate('services')} className="text-slate-300 hover:text-white transition font-medium">Services</button>
          <button onClick={() => onNavigate('portfolio')} className="text-slate-300 hover:text-white transition font-medium">Projects</button>
          <button onClick={() => onNavigate('support')} className="text-slate-300 hover:text-white transition font-medium">Support</button>
          <a href="/admin" className="px-4 py-2 bg-gradient-to-r from-electric-blue to-orange-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-electric-blue/40 transition">Admin</a>

        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2">
          {isOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
        </button>
      </div>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-charcoal-900 border-t border-charcoal-700 p-6 space-y-4"
        >
          <button onClick={() => { onNavigate('home'); setIsOpen(false); }} className="block w-full text-left p-3 text-slate-300 hover:text-white hover:bg-charcoal-800 rounded-lg transition">Home</button>
          <button onClick={() => { onNavigate('about'); setIsOpen(false); }} className="block w-full text-left p-3 text-slate-300 hover:text-white hover:bg-charcoal-800 rounded-lg transition">About</button>
          <button onClick={() => { onNavigate('services'); setIsOpen(false); }} className="block w-full text-left p-3 text-slate-300 hover:text-white hover:bg-charcoal-800 rounded-lg transition">Services</button>
          <button onClick={() => { onNavigate('portfolio'); setIsOpen(false); }} className="block w-full text-left p-3 text-slate-300 hover:text-white hover:bg-charcoal-800 rounded-lg transition">Projects</button>
          <button onClick={() => { onNavigate('support'); setIsOpen(false); }} className="block w-full text-left p-3 text-slate-300 hover:text-white hover:bg-charcoal-800 rounded-lg transition">Support</button>
          <a href="/admin" className="block w-full text-left p-3 bg-gradient-to-r from-electric-blue to-orange-500 text-white rounded-lg font-medium">Admin</a>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = ({ onNavigate }: { onNavigate: (id: string) => void }) => {
  const [heroTitle] = useState(localStorage.getItem('heroTitle') || 'Digital Solutions for Your Business');
  const [heroSubtitle] = useState(localStorage.getItem('heroSubtitle') || 'We create beautiful, functional websites and management systems that transform your vision into reality.');

  return (
    <section id="home" className="relative py-32 md:py-48 overflow-hidden">
      {/* Animated Background with blur */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal-900 via-charcoal-800 to-charcoal-900" />
        <img
          src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200"
          alt="coding background"
          className="absolute inset-0 w-full h-full object-cover opacity-10 blur-3xl"
        />
      </div>

      {/* Animated gradient orbs */}
      <div className="absolute inset-0 pointer-events-none -z-5">
        <motion.div
          animate={{ 
            x: [0, 100, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            x: [0, -100, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-1/3 right-1/3 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-block mb-8"
          >
            <span className="inline-block px-6 py-2 bg-gradient-to-r from-electric-blue/20 to-orange-500/20 border border-electric-blue/30 rounded-full text-sm font-bold text-electric-blue">
              ✨ Professional Web Solutions
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight"
          >
            {heroTitle.split(' ').slice(0, 3).join(' ')}
            <br />
            <span className="bg-gradient-to-r from-electric-blue via-orange-500 to-purple-500 bg-clip-text text-transparent animate-pulse">
              {heroTitle.split(' ').slice(3).join(' ')}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            {heroSubtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('support')}
              className="px-8 py-4 md:px-12 md:py-5 bg-gradient-to-r from-electric-blue to-orange-500 text-white rounded-xl font-bold hover:shadow-2xl hover:shadow-electric-blue/50 transition-all shadow-lg shadow-electric-blue/20 flex items-center gap-3 text-lg"
            >
              Get Started Now <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('services')}
              className="px-8 py-4 md:px-12 md:py-5 bg-charcoal-800 border-2 border-electric-blue/30 hover:border-electric-blue text-white rounded-xl font-bold transition-all flex items-center gap-3 text-lg"
            >
              Explore Services
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-16 pt-16 border-t border-charcoal-700/50 grid grid-cols-3 gap-8"
          >
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-electric-blue to-orange-500 bg-clip-text text-transparent">50+</p>
              <p className="text-slate-400 text-sm mt-2">Projects Delivered</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-electric-blue to-orange-500 bg-clip-text text-transparent">100%</p>
              <p className="text-slate-400 text-sm mt-2">Client Satisfaction</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-electric-blue to-orange-500 bg-clip-text text-transparent">24/7</p>
              <p className="text-slate-400 text-sm mt-2">Support Available</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  // Timeline, Mission, Values, Team Grid
  const timeline = [
    { year: '2018', event: 'Handstech founded with a vision for digital innovation.' },
    { year: '2020', event: 'Launched our first SaaS product and grew our team.' },
    { year: '2022', event: 'Expanded globally, serving clients in 10+ countries.' },
    { year: '2025', event: 'Awarded for excellence in web solutions.' },
  ];
  const mission = "Empowering businesses with creative, reliable, and scalable digital solutions.";
  const values = [
    { icon: <Sparkles className="w-6 h-6 text-yellow-400" />, label: 'Innovation' },
    { icon: <TrendingUp className="w-6 h-6 text-green-400" />, label: 'Growth' },
    { icon: <CheckCircle className="w-6 h-6 text-blue-400" />, label: 'Quality' },
    { icon: <Code className="w-6 h-6 text-purple-400" />, label: 'Expertise' },
  ];
  const team = [
    { name: 'Ava Smith', role: 'CEO', img: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { name: 'Liam Brown', role: 'Lead Developer', img: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { name: 'Sophia Lee', role: 'UI/UX Designer', img: 'https://randomuser.me/api/portraits/women/65.jpg' },
    { name: 'Noah Kim', role: 'Project Manager', img: 'https://randomuser.me/api/portraits/men/76.jpg' },
  ];

  return (
    <section id="about" className="py-32 bg-gradient-to-br from-charcoal-900 via-charcoal-800 to-charcoal-900">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-extrabold text-white mb-20 text-center tracking-tight"
        >
          About Handstech
        </motion.h2>
        {/* Timeline */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-electric-blue mb-8 text-center">Our Journey</h3>
          <ol className="relative border-l-4 border-electric-blue/30 ml-6">
            {timeline.map((item, idx) => (
              <li key={idx} className="mb-12 ml-6">
                <span className="absolute -left-7 flex items-center justify-center w-12 h-12 bg-electric-blue text-white rounded-full font-bold text-xl border-4 border-white/10 shadow-lg">{item.year}</span>
                <div className="bg-charcoal-800 border border-charcoal-700 rounded-xl p-6 ml-8 shadow-lg">
                  <p className="text-lg text-slate-200">{item.event}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        {/* Mission & Values */}
        <div className="grid md:grid-cols-2 gap-16 mb-20 items-center">
          <div>
            <h3 className="text-2xl font-bold text-orange-500 mb-6">Our Mission</h3>
            <p className="text-xl text-slate-200 mb-8">{mission}</p>
            <h4 className="text-lg font-bold text-electric-blue mb-4">Our Values</h4>
            <ul className="flex flex-wrap gap-6">
              {values.map((v, idx) => (
                <li key={idx} className="flex items-center gap-3 bg-charcoal-800 border border-charcoal-700 rounded-xl px-5 py-3 shadow">
                  {v.icon}
                  <span className="text-slate-200 font-semibold">{v.label}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* Team Grid */}
          <div>
            <h3 className="text-2xl font-bold text-orange-500 mb-6">Meet the Team</h3>
            <div className="grid grid-cols-2 gap-8">
              {team.map((member, idx) => (
                <div key={idx} className="flex flex-col items-center bg-charcoal-800 border border-charcoal-700 rounded-2xl p-6 shadow-lg">
                  <img src={member.img} alt={member.name} className="w-20 h-20 rounded-full mb-4 border-4 border-electric-blue/30 object-cover" />
                  <span className="text-lg font-bold text-white mb-1">{member.name}</span>
                  <span className="text-sm text-slate-400">{member.role}</span>
                </div>
              ))}
            </div>
          </div>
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

  const getIcon = (iconName: string) => {
    const iconMap: { [key: string]: any } = {
      'ShoppingCart': <ShoppingCart className="w-12 h-12" />,
      'Palette': <Palette className="w-12 h-12" />,
      'Cpu': <Cpu className="w-12 h-12" />,
    };
    return iconMap[iconName] || <Cpu className="w-12 h-12" />;
  };

  const colors = [
    'from-blue-600/20 to-cyan-600/10 border-blue-500/30 hover:border-blue-500/60 hover:shadow-blue-500/20',
    'from-purple-600/20 to-pink-600/10 border-purple-500/30 hover:border-purple-500/60 hover:shadow-purple-500/20',
    'from-green-600/20 to-emerald-600/10 border-green-500/30 hover:border-green-500/60 hover:shadow-green-500/20',
  ];

  const iconColors = ['text-blue-400', 'text-purple-400', 'text-green-400'];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-charcoal-900 via-charcoal-800 to-charcoal-900">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold text-white mb-16 text-center pb-6 border-b border-charcoal-700"
        >
          Our Services
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {displayServices.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`group relative overflow-hidden p-10 rounded-2xl border ${colors[idx % colors.length]} transition-all hover:shadow-2xl cursor-pointer`}
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-all" />
              
              {/* Animated background elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-white/10 to-transparent rounded-full"
              />
              
              <div className="relative z-10">
                <motion.div
                  className={`text-4xl mb-6 group-hover:scale-110 transition-transform ${iconColors[idx % iconColors.length]}`}
                  whileHover={{ rotate: 20 }}
                >
                  {getIcon(service.icon)}
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-electric-blue group-hover:to-orange-500 group-hover:bg-clip-text transition-all">{service.title}</h3>
                <p className="text-slate-300 leading-relaxed group-hover:text-slate-200 transition-all">{service.description}</p>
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
    <section id="portfolio" className="py-32 bg-gradient-to-b from-charcoal-800 via-charcoal-800 to-charcoal-900">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-extrabold text-white mb-20 text-center tracking-tight"
        >
          Our Work
        </motion.h2>
        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded-full font-bold text-lg border-2 transition-all ${activeTab === cat ? 'bg-electric-blue text-white border-electric-blue' : 'bg-charcoal-900 text-slate-300 border-charcoal-700 hover:bg-electric-blue/10 hover:text-electric-blue'}`}
            >
              {cat}
            </button>
          ))}
        </div>
        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {displayProjects.filter(p => activeTab === 'All' || p.category === activeTab).map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="break-inside-avoid bg-charcoal-900 rounded-3xl overflow-hidden border-2 border-charcoal-700 hover:border-electric-blue shadow-lg group relative"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-charcoal-800/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <a
                    href={project.url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 bg-gradient-to-r from-electric-blue to-orange-500 text-white rounded-xl font-bold shadow-lg hover:shadow-electric-blue/40 transition-all text-lg"
                  >
                    <ArrowRight className="w-5 h-5 inline-block mr-2" /> View Project
                  </a>
                </div>
                <span className="absolute top-5 left-5 px-4 py-1 text-xs font-bold text-white rounded-full shadow-lg bg-gradient-to-r from-electric-blue to-orange-500 z-20 tracking-widest uppercase">{project.category}</span>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-extrabold text-white mb-2 tracking-tight">{project.title}</h3>
                <p className="text-slate-300 leading-relaxed mb-4 text-base">{project.description}</p>
                <div className="flex items-center gap-2 mt-auto">
                  <span className="text-xs text-slate-400 font-semibold uppercase tracking-widest">Size:</span>
                  <span className="text-xs font-bold text-electric-blue">{project.size}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        {/* Call to Action */}
        <div className="text-center mt-24">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-block px-12 py-6 bg-gradient-to-r from-electric-blue to-orange-500 text-white rounded-2xl font-bold text-2xl shadow-lg hover:shadow-electric-blue/40 transition-all"
          >
            Start Your Project With Us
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
      gradient: 'from-green-600/15 via-green-500/5 to-transparent',
      border: 'border-green-500/30 hover:border-green-500/60',
      shadow: 'hover:shadow-green-500/20',
      iconColor: 'text-green-500',
      buttonGradient: 'from-green-600 to-emerald-600',
      description: 'Quick messages and instant support for all your queries'
    },
    {
      name: 'Email',
      link: `mailto:${email}`,
      icon: Mail,
      gradient: 'from-blue-600/15 via-blue-500/5 to-transparent',
      border: 'border-blue-500/30 hover:border-blue-500/60',
      shadow: 'hover:shadow-blue-500/20',
      iconColor: 'text-blue-500',
      buttonGradient: 'from-blue-600 to-cyan-600',
      description: 'Professional inquiries and detailed project discussions'
    },
    {
      name: 'Zoom Meeting',
      link: zoomUrl,
      icon: Video,
      gradient: 'from-purple-600/15 via-purple-500/5 to-transparent',
      border: 'border-purple-500/30 hover:border-purple-500/60',
      shadow: 'hover:shadow-purple-500/20',
      iconColor: 'text-purple-400',
      buttonGradient: 'from-purple-600 to-violet-600',
      description: 'Schedule video consultations and presentations with our team'
    }
  ];

  return (
    <section id="support" className="py-24 bg-charcoal-900">
      <div className="container mx-auto px-6">
        <motion.div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-white mb-6"
          >
            Get in Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"
          >
            Choose your preferred way to contact us and let's discuss how we can help transform your business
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
                className={`group bg-gradient-to-br ${channel.gradient} border ${channel.border} rounded-2xl p-10 text-center ${channel.shadow} transition-all cursor-pointer hover:shadow-2xl`}
              >
                {/* Animated background gradient */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 rounded-2xl"
                />

                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className={`w-20 h-20 ${channel.iconColor} mx-auto mb-6 relative z-10`}
                >
                  <Icon className="w-20 h-20" />
                </motion.div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-electric-blue group-hover:to-orange-500 group-hover:bg-clip-text transition-all">{channel.name}</h3>
                <p className="text-slate-300 mb-8 leading-relaxed text-sm">{channel.description}</p>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full px-6 py-3 bg-gradient-to-r ${channel.buttonGradient} hover:shadow-lg text-white rounded-lg font-bold transition-all`}
                >
                  {channel.name === 'Email' ? 'Send Email' : channel.name === 'WhatsApp' ? 'Chat Now' : 'Join Meeting'}
                </motion.div>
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
    <section id="contact" className="py-12 bg-charcoal-800">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-white mb-8 text-center pb-4 border-b border-charcoal-700"
        >
          Contact Us
        </motion.h2>
        <div className="max-w-2xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8">
          {/* Quick Contact Cards */}
          <div className="flex-1 flex flex-col gap-6 w-full">
            <motion.a
              href={`mailto:${email}`}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-electric-blue/10 to-orange-500/10 border border-electric-blue/30 rounded-xl text-white hover:shadow-lg transition-all"
            >
              <Mail className="w-7 h-7 text-electric-blue" />
              <span className="font-semibold">{email}</span>
            </motion.a>
            <motion.a
              href={`tel:${phone}`}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-orange-500/10 to-electric-blue/10 border border-orange-500/30 rounded-xl text-white hover:shadow-lg transition-all"
            >
              <Phone className="w-7 h-7 text-orange-500" />
              <span className="font-semibold">{phone}</span>
            </motion.a>
            <motion.a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-500/10 to-electric-blue/10 border border-green-500/30 rounded-xl text-white hover:shadow-lg transition-all"
            >
              <MessageCircle className="w-7 h-7 text-green-500" />
              <span className="font-semibold">WhatsApp</span>
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => setShowForm((v) => !v)}
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-500/10 to-electric-blue/10 border border-purple-500/30 rounded-xl text-white hover:shadow-lg transition-all font-semibold justify-center"
            >
              <MessageCircle className="w-7 h-7 text-purple-400" />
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
                className="flex-1 w-full mt-8 md:mt-0 bg-gradient-to-br from-charcoal-900 to-charcoal-800 p-6 rounded-2xl border border-charcoal-700 hover:border-electric-blue/30 transition-all"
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
                      className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white placeholder-slate-500 focus:border-electric-blue outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-2 font-semibold">Your Email</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white placeholder-slate-500 focus:border-electric-blue outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-2 font-semibold">Your Message</label>
                    <textarea
                      placeholder="Tell us about your project..."
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-charcoal-900 border border-charcoal-700 rounded-lg p-3 text-white placeholder-slate-500 focus:border-electric-blue outline-none transition resize-none"
                    />
                  </div>
                  <button
                    onClick={handleSubmit}
                    className="w-full px-6 py-3 bg-gradient-to-r from-electric-blue to-orange-500 hover:shadow-lg hover:shadow-electric-blue/40 text-white font-bold rounded-lg transition-all text-base"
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
        className="fixed bottom-8 right-8 z-50 p-4 bg-gradient-to-r from-electric-blue to-orange-500 text-white rounded-full shadow-lg hover:scale-105 transition-all flex items-center gap-2"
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
              className="bg-charcoal-900 border border-electric-blue/30 rounded-2xl p-8 w-full max-w-md relative"
              onClick={e => e.stopPropagation()}
            >
              <button onClick={() => setOpen(false)} className="absolute top-3 right-3 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2"><MessageCircle className="w-6 h-6 text-electric-blue" />Quick Message</h2>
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
                  className="w-full bg-charcoal-800 border border-charcoal-700 rounded-lg p-3 text-white placeholder-slate-500 focus:border-electric-blue outline-none transition"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-charcoal-800 border border-charcoal-700 rounded-lg p-3 text-white placeholder-slate-500 focus:border-electric-blue outline-none transition"
                />
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-charcoal-800 border border-charcoal-700 rounded-lg p-3 text-white placeholder-slate-500 focus:border-electric-blue outline-none transition resize-none"
                />
                <button
                  onClick={handleSend}
                  className="w-full px-6 py-3 bg-gradient-to-r from-electric-blue to-orange-500 hover:shadow-lg hover:shadow-electric-blue/40 text-white font-bold rounded-lg transition-all text-base"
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
  <footer className="bg-gradient-to-b from-charcoal-800 to-charcoal-900 border-t border-charcoal-700/50 py-16">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-10 mb-12 pb-12 border-b border-charcoal-700/50">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }}
          className="group"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-electric-blue to-orange-500 rounded-lg" />
            <h3 className="text-xl font-bold bg-gradient-to-r from-electric-blue to-orange-500 bg-clip-text text-transparent">Handstech</h3>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-all">Digital solutions for modern businesses. Transforming ideas into reality with cutting-edge technology.</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-electric-blue to-orange-500 rounded-full" />
            Services
          </h3>
          <ul className="space-y-3">
            <li><a href="#services" className="text-slate-400 hover:text-electric-blue hover:translate-x-1 transition-all inline-block">E-Commerce Solutions</a></li>
            <li><a href="#services" className="text-slate-400 hover:text-electric-blue hover:translate-x-1 transition-all inline-block">Portfolio Design</a></li>
            <li><a href="#services" className="text-slate-400 hover:text-electric-blue hover:translate-x-1 transition-all inline-block">Management Systems</a></li>
          </ul>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-electric-blue to-orange-500 rounded-full" />
            Company
          </h3>
          <ul className="space-y-3">
            <li><a href="#about" className="text-slate-400 hover:text-electric-blue hover:translate-x-1 transition-all inline-block">About Us</a></li>
            <li><a href="#portfolio" className="text-slate-400 hover:text-electric-blue hover:translate-x-1 transition-all inline-block">Projects</a></li>
            <li><a href="#support" className="text-slate-400 hover:text-electric-blue hover:translate-x-1 transition-all inline-block">Contact</a></li>
          </ul>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-electric-blue to-orange-500 rounded-full" />
            Legal
          </h3>
          <ul className="space-y-3">
            <li><a href="#" className="text-slate-400 hover:text-electric-blue hover:translate-x-1 transition-all inline-block">Privacy Policy</a></li>
            <li><a href="#" className="text-slate-400 hover:text-electric-blue hover:translate-x-1 transition-all inline-block">Terms of Service</a></li>
            <li><a href="#support" className="text-slate-400 hover:text-electric-blue hover:translate-x-1 transition-all inline-block">Contact Us</a></li>
          </ul>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-center"
      >
        <div className="inline-block mb-4 p-4 bg-gradient-to-r from-electric-blue/10 to-orange-500/10 border border-electric-blue/30 rounded-lg">
          <p className="text-slate-400 text-sm">Ready to start your project?</p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="#support"
            className="inline-block mt-2 px-6 py-2 bg-gradient-to-r from-electric-blue to-orange-500 text-white rounded-lg font-bold text-sm"
          >
            Get in Touch
          </motion.a>
        </div>
        <p className="text-slate-500 text-sm">&copy; 2026 Handstech. All rights reserved. | Built with passion & innovation</p>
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
