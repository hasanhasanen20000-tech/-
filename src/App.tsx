/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Search, 
  Smartphone, 
  Monitor, 
  Globe, 
  Layout, 
  Download, 
  Upload, 
  User as UserIcon, 
  Lock, 
  ChevronRight, 
  ChevronLeft,
  Calendar,
  Clock,
  CheckCircle2,
  X,
  LogOut,
  AppWindow,
  ExternalLink
} from 'lucide-react';

// --- Types ---

type AppType = 'website' | 'application';
type Platform = 'mobile' | 'pc';

interface AppEntry {
  id: string;
  type: AppType;
  name: string;
  creatorName: string;
  creatorId: string;
  icon?: string;
  featuredImage?: string; // Added featured image
  description: string;
  // For Website
  url?: string;
  // For App
  platform?: Platform;
  fileName?: string;
  fileSize?: string;
  // Scheduling
  releaseDate?: string; // ISO string
  createdAt: string;
}

interface User {
  id: string;
  name: string;
  passwordHash: string;
}

// --- Components ---

const Button = ({ 
  children, 
  onClick, 
  type = 'button', 
  variant = 'primary', 
  className = '',
  disabled = false,
  icon: Icon
}: any) => {
  const base = "flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-medium transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 font-arabic";
  const variants: any = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20",
    secondary: "bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-50",
    ghost: "bg-transparent text-neutral-600 hover:bg-neutral-100",
    danger: "bg-red-50 text-red-600 hover:bg-red-100"
  };

  return (
    <button 
      type={type} 
      onClick={onClick} 
      className={`${base} ${variants[variant]} ${className}`}
      disabled={disabled}
    >
      {Icon && <Icon size={18} />}
      {children}
    </button>
  );
};

const Input = ({ label, type = 'text', value, onChange, placeholder, icon: Icon, required = false }: any) => (
  <div className="w-full space-y-1.5 text-right">
    {label && <label className="text-sm font-medium text-neutral-600 font-arabic">{label}</label>}
    <div className="relative group">
      {Icon && <div className="absolute top-1/2 left-3 -translate-y-1/2 text-neutral-400 group-focus-within:text-blue-600 transition-colors"><Icon size={18} /></div>}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className={`w-full bg-white border border-neutral-200 rounded-xl py-2.5 ${Icon ? 'pl-10 pr-4' : 'px-4'} text-right focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-arabic`}
        dir="rtl"
      />
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [apps, setApps] = useState<AppEntry[]>([]);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Initialization
  useEffect(() => {
    const savedUser = localStorage.getItem('hassan_pst_current_user');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));

    const savedApps = localStorage.getItem('hassan_pst_apps');
    if (savedApps) {
      setApps(JSON.parse(savedApps));
    } else {
      // Initial mock data
      const initialApps: AppEntry[] = [
        {
          id: 'm1',
          type: 'application',
          name: 'ببجي موبايل',
          description: 'لعبة القتال والبقاء الأكثر شهرة عالمياً بمؤثرات بصرية مذهلة.',
          creatorName: 'حسن حسانين',
          creatorId: 'admin',
          platform: 'mobile',
          fileSize: '1.2 GB',
          createdAt: new Date().toISOString()
        },
        {
          id: 'm2',
          type: 'website',
          name: 'يوتيوب',
          description: 'رابط مباشر لمشاهدة أحدث الفيديوهات التعليمية والترفيهية.',
          creatorName: 'أدمن النظام',
          creatorId: 'admin',
          url: 'https://youtube.com',
          createdAt: new Date().toISOString()
        }
      ];
      setApps(initialApps);
      localStorage.setItem('hassan_pst_apps', JSON.stringify(initialApps));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('hassan_pst_apps', JSON.stringify(apps));
  }, [apps]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('hassan_pst_current_user', JSON.stringify(user));
    setIsAuthOpen(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('hassan_pst_current_user');
  };

  const addApp = (newApp: AppEntry) => {
    setApps([newApp, ...apps]);
    setIsWizardOpen(false);
  };

  const filteredApps = useMemo(() => {
    const now = new Date();
    return apps.filter(app => {
      // Basic released check
      const isReleased = !app.releaseDate || new Date(app.releaseDate) <= now;
      if (!isReleased && app.creatorId !== currentUser?.id) return false;
      
      const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            app.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesSearch;
    });
  }, [apps, searchQuery, currentUser]);

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col font-sans" dir="rtl">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-bottom border-neutral-200 px-4 md:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <AppWindow size={24} />
          </div>
          <div className="hidden md:block text-right">
            <h1 className="font-bold text-lg leading-tight font-arabic">حسن حسانين</h1>
            <p className="text-xs text-neutral-500 font-arabic opacity-70 italic font-mono">PLAY STORE</p>
          </div>
        </div>

        <div className="flex-1 max-w-lg mx-8 hidden md:block">
          <div className="relative group">
            <Search className="absolute top-1/2 right-3 -translate-y-1/2 text-neutral-400 group-focus-within:text-blue-600" size={18} />
            <input 
              type="text" 
              placeholder="ابحث عن تطبيقات، ألعاب..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-100 border-none rounded-full py-2 pr-10 pl-4 focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all text-right font-arabic"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          {currentUser ? (
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold font-arabic">{currentUser.name}</p>
                <button onClick={handleLogout} className="text-[10px] text-red-500 hover:underline flex items-center gap-1 font-arabic">
                  تسجيل الخروج <LogOut size={10} />
                </button>
              </div>
              <Button 
                variant="primary" 
                onClick={() => setIsWizardOpen(true)}
                className="!px-4"
              >
                <Plus size={20} />
                <span className="hidden sm:inline">أضف تطبيق</span>
              </Button>
            </div>
          ) : (
            <Button onClick={() => setIsAuthOpen(true)} variant="secondary" className="!px-4">
              <UserIcon size={20} />
              <span>دخول</span>
            </Button>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        <header className="mb-8 text-center md:text-right">
          <h2 className="text-3xl font-bold text-neutral-900 font-arabic mb-2">اكتشف التطبيقات الرائعة</h2>
          <p className="text-neutral-500 font-arabic">تطبيقات ومواقع مختارة بدقة لمجتمع حسن حسانين</p>
        </header>

        {filteredApps.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-neutral-400">
            <div className="mb-4 bg-white p-6 rounded-full shadow-sm">
              <Search size={48} className="opacity-20" />
            </div>
            <p className="text-lg font-arabic">لا توجد تطبيقات لعرضها حالياً</p>
            {currentUser && <Button onClick={() => setIsWizardOpen(true)} variant="ghost" className="mt-4 font-arabic">كن أول من يضيف تطبيقاً</Button>}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredApps.map((app) => (
                <AppCard key={app.id} app={app} currentUser={currentUser} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      {/* Auth Modal */}
      <AnimatePresence>
        {isAuthOpen && (
          <AuthModal 
            onClose={() => setIsAuthOpen(false)} 
            onAuth={handleLogin} 
          />
        )}
      </AnimatePresence>

      {/* Wizard Modal */}
      <AnimatePresence>
        {isWizardOpen && currentUser && (
          <AddAppWizard 
            user={currentUser}
            onClose={() => setIsWizardOpen(false)} 
            onSubmit={addApp}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Sub-components ---

function AppCard({ app, currentUser }: any) {
  const isScheduled = !!(app.releaseDate && new Date(app.releaseDate) > new Date());
  
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all flex flex-col group h-full"
    >
      <div className="relative aspect-video bg-neutral-100 flex items-center justify-center overflow-hidden">
        {app.featuredImage || app.icon ? (
          <img src={app.featuredImage || app.icon} alt={app.name} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500" />
        ) : (
          <div className="w-16 h-16 bg-neutral-200 rounded-2xl flex items-center justify-center text-neutral-400">
            {app.type === 'website' ? <Globe size={32} /> : <AppWindow size={32} />}
          </div>
        )}
        
        {/* Profile Icon Overlay */}
        {app.featuredImage && app.icon && (
          <div className="absolute bottom-3 left-3 w-10 h-10 rounded-lg border-2 border-white shadow-lg overflow-hidden bg-white z-10">
             <img src={app.icon} alt="icon" className="w-full h-full object-cover" />
          </div>
        )}
        
        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-sm ${
            app.type === 'website' ? 'bg-orange-500/90 text-white' : 'bg-blue-600/90 text-white'
          }`}>
            {app.type === 'website' ? 'مقطع' : 'تطبيق'}
          </div>
          {isScheduled && (
            <div className="bg-amber-500/90 text-white px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
              <Clock size={10} /> مجدول
            </div>
          )}
        </div>

        {/* Action Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            {app.type === 'website' ? (
                <a href={app.url} target="_blank" rel="noopener noreferrer" className="bg-white text-black px-6 py-2 rounded-xl font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform font-arabic">
                  زيارة الموقع <ExternalLink size={18} />
                </a>
            ) : (
                <button className="bg-white text-black px-6 py-2 rounded-xl font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform font-arabic disabled:opacity-50" disabled={isScheduled}>
                  تحميل {app.platform === 'pc' ? 'للكومبيوتر' : 'للموبايل'} <Download size={18} />
                </button>
            )}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col text-right">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-lg text-neutral-900 group-hover:text-blue-600 transition-colors font-arabic truncate">{app.name}</h3>
          {app.platform && (
            <div className="text-neutral-400">
              {app.platform === 'pc' ? <Monitor size={16} /> : <Smartphone size={16} />}
            </div>
          )}
        </div>
        
        <p className="text-sm text-neutral-500 mb-4 line-clamp-2 font-arabic flex-1">{app.description}</p>
        
        <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-neutral-100 rounded-full flex items-center justify-center text-neutral-500">
              <UserIcon size={12} />
            </div>
            <span className="text-xs text-neutral-600 font-arabic">بواسطة: {app.creatorName}</span>
          </div>
          {app.fileSize && <span className="text-[10px] bg-neutral-100 text-neutral-500 px-2 py-0.5 rounded italic">{app.fileSize}</span>}
        </div>
      </div>
    </motion.div>
  );
}

function AuthModal({ onClose, onAuth }: any) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const usersStr = localStorage.getItem('hassan_pst_users') || '[]';
    const users: User[] = JSON.parse(usersStr);

    if (isLogin) {
      const user = users.find(u => u.name === name && u.passwordHash === password); // Simplify hash for demo
      if (user) {
        onAuth(user);
      } else {
        setError('اسم المستخدم أو كلمة المرور غير صحيحة');
      }
    } else {
      if (users.some(u => u.name === name)) {
        setError('اسم المستخدم مأخوذ بالفعل');
        return;
      }
      const newUser: User = { 
        id: Math.random().toString(36).substr(2, 9), 
        name, 
        passwordHash: password 
      };
      const updatedUsers = [...users, newUser];
      localStorage.setItem('hassan_pst_users', JSON.stringify(updatedUsers));
      onAuth(newUser);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-neutral-900/60 backdrop-blur-md"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl"
      >
        <div className="p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Lock size={32} />
            </div>
            <h2 className="text-2xl font-bold text-neutral-900 font-arabic">
              {isLogin ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
            </h2>
            <p className="text-neutral-500 font-arabic">مرحباً بك في متجر حسن حسانين</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input 
              label="الاسم" 
              placeholder="أدخل اسمك" 
              icon={UserIcon} 
              value={name}
              onChange={setName}
              required
            />
            <Input 
              label="كلمة المرور" 
              type="password" 
              placeholder="••••••••" 
              icon={Lock} 
              value={password}
              onChange={setPassword}
              required
            />
            
            {error && <p className="text-red-500 text-xs font-arabic text-right">{error}</p>}

            <Button type="submit" className="w-full">
              {isLogin ? 'دخول' : 'اشتراك الآن'}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm font-arabic">
            <span className="text-neutral-500">
              {isLogin ? 'ليس لديك حساب؟' : 'لديك حساب بالفعل؟'}
            </span>
            <button 
              onClick={() => setIsLogin(!isLogin)} 
              className="mr-2 text-blue-600 font-bold hover:underline"
            >
              {isLogin ? 'سجل الآن' : 'سجل دخولك'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function AddAppWizard({ user, onClose, onSubmit }: any) {
  const [step, setStep] = useState(1);
  const [type, setType] = useState<AppType | null>(null);
  
  // App Data
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState<string>('');
  const [featuredImage, setFeaturedImage] = useState<string>('');
  
  // Platform Type specific
  const [url, setUrl] = useState('');
  const [platform, setPlatform] = useState<Platform>('mobile');
  const [fileName, setFileName] = useState('');
  
  // Scheduling
  const [releaseMode, setReleaseMode] = useState<'now' | 'schedule'>('now');
  const [releaseDate, setReleaseDate] = useState('');

  const canNext = () => {
    if (step === 1) return type !== null;
    if (step === 2) {
      if (type === 'website') return name && description && url;
      if (type === 'application') return name && description && platform && fileName;
    }
    return true;
  };

  const handleNext = () => {
    if (canNext()) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const submit = () => {
    const newApp: AppEntry = {
      id: Math.random().toString(36).substr(2, 9),
      type: type!,
      name,
      description,
      creatorName: user.name,
      creatorId: user.id,
      icon,
      featuredImage,
      url: type === 'website' ? url : undefined,
      platform: type === 'application' ? platform : undefined,
      fileName: type === 'application' ? fileName : undefined,
      fileSize: type === 'application' ? '14.2 MB' : undefined, // Mock size
      releaseDate: releaseMode === 'schedule' ? releaseDate : undefined,
      createdAt: new Date().toISOString()
    };
    onSubmit(newApp);
  };

  const handleIconUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) return alert('الصورة كبيرة جداً (الحد الأقصى 2 ميجابايت)');
      const reader = new FileReader();
      reader.onload = (event) => setIcon(event.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleFeaturedImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) return alert('الصورة كبيرة جداً (الحد الأقصى 5 ميجابايت)');
      const reader = new FileReader();
      reader.onload = (event) => setFeaturedImage(event.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleAppFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-neutral-900/60 backdrop-blur-md" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between bg-neutral-50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <Plus size={18} />
            </div>
            <h2 className="text-xl font-bold font-arabic">إضافة تطبيق جديد</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-neutral-200 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Steps Progress */}
        <div className="px-8 pt-6 flex justify-center gap-2">
          {[1, 2, 3].map(i => (
            <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${step >= i ? 'w-12 bg-blue-600' : 'w-6 bg-neutral-200'}`} />
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            
            {/* Step 1: Type Selection */}
            {step === 1 && (
              <motion.div 
                key="step1" 
                initial={{ opacity: 0, x: -20 }} 
                animate={{ opacity: 1, x: 0 }} 
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h3 className="text-lg font-bold font-arabic mb-2">ماذا تريد أن تضيف؟</h3>
                  <p className="text-sm text-neutral-500 font-arabic">حدد نوع المحتوى الذي تود نشره في المتجر</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button 
                    onClick={() => setType('website')}
                    className={`flex flex-col items-center justify-center p-8 rounded-3xl border-2 transition-all group ${
                      type === 'website' ? 'border-blue-600 bg-blue-50' : 'border-neutral-100 hover:border-blue-200 hover:bg-neutral-50'
                    }`}
                  >
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                      type === 'website' ? 'bg-blue-600 text-white' : 'bg-neutral-100 text-neutral-400 group-hover:bg-blue-100 group-hover:text-blue-500'
                    }`}>
                      <Globe size={32} />
                    </div>
                    <span className="font-bold font-arabic">موقع إلكتروني</span>
                    <p className="text-xs text-neutral-500 mt-2 font-arabic">نشر رابط لموقع أو أداة ويب</p>
                  </button>

                  <button 
                    onClick={() => setType('application')}
                    className={`flex flex-col items-center justify-center p-8 rounded-3xl border-2 transition-all group ${
                      type === 'application' ? 'border-blue-600 bg-blue-50' : 'border-neutral-100 hover:border-blue-200 hover:bg-neutral-50'
                    }`}
                  >
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                      type === 'application' ? 'bg-blue-600 text-white' : 'bg-neutral-100 text-neutral-400 group-hover:bg-blue-100 group-hover:text-blue-500'
                    }`}>
                      <Layout size={32} />
                    </div>
                    <span className="font-bold font-arabic">تطبيق</span>
                    <p className="text-xs text-neutral-500 mt-2 font-arabic">رفع ملف تطبيق (APK, EXE, etc)</p>
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Details */}
            {step === 2 && (
              <motion.div 
                key="step2" 
                initial={{ opacity: 0, x: -20 }} 
                animate={{ opacity: 1, x: 0 }} 
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Left Column: Form Fields */}
                  <div className="md:col-span-2 space-y-4">
                    <Input label="اسم التطبيق / الموقع" placeholder="مثال: متصفح حسن" value={name} onChange={setName} required />
                    
                    <div className="w-full space-y-1.5 text-right">
                      <label className="text-sm font-medium text-neutral-600 font-arabic">وصف مختصر</label>
                      <textarea 
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="اشرح مميزات تطبيقك في جملة أو جملتين..."
                        className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-2.5 min-h-[80px] text-right focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-arabic"
                      />
                    </div>
                    
                    {type === 'website' && (
                      <Input label="رابط الموقع" placeholder="https://example.com" icon={Globe} value={url} onChange={setUrl} required />
                    )}

                    {type === 'application' && (
                      <div className="space-y-4">
                        <label className="text-sm font-medium text-neutral-600 font-arabic block">المنصة المحظوظة</label>
                        <div className="grid grid-cols-2 gap-4">
                          <button 
                            onClick={() => setPlatform('mobile')}
                            className={`flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${platform === 'mobile' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-neutral-200 text-neutral-500 hover:bg-neutral-50'}`}
                          >
                            <Smartphone size={18} />
                            <span className="text-sm font-bold font-arabic">للهاتف</span>
                          </button>
                          <button 
                            onClick={() => setPlatform('pc')}
                            className={`flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${platform === 'pc' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-neutral-200 text-neutral-500 hover:bg-neutral-50'}`}
                          >
                            <Monitor size={18} />
                            <span className="text-sm font-bold font-arabic">للكمبيوتر</span>
                          </button>
                        </div>

                        <div className="p-4 border-2 border-dashed border-neutral-200 rounded-2xl flex flex-col items-center justify-center group hover:border-blue-400 transition-colors cursor-pointer relative overflow-hidden bg-neutral-50">
                          <input type="file" onChange={handleAppFileUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                          <Upload className={`mb-1 transition-colors ${fileName ? 'text-green-500' : 'text-neutral-400 group-hover:text-blue-500'}`} size={24} />
                          <p className="text-xs font-bold font-arabic truncate max-w-full px-4">{fileName || 'إرفاق ملف التطبيق'}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Visuals */}
                  <div className="space-y-6">
                    {/* Featured Image */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-neutral-600 font-arabic block text-right">صورة العرض</label>
                      <div className="aspect-video bg-neutral-100 rounded-2xl border-2 border-dashed border-neutral-200 relative group overflow-hidden flex items-center justify-center">
                        {featuredImage ? (
                          <img src={featuredImage} alt="Featured" className="w-full h-full object-cover" />
                        ) : (
                          <div className="flex flex-col items-center text-neutral-400">
                             <Plus size={24} />
                             <span className="text-[10px] font-arabic mt-1">صورة رئيسية</span>
                          </div>
                        )}
                        <input type="file" accept="image/*" onChange={handleFeaturedImageUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                           <span className="text-xs text-white font-bold font-arabic ring-1 ring-white/50 px-3 py-1 rounded-full">رفع صورة</span>
                        </div>
                      </div>
                    </div>

                    {/* Icon */}
                    <div className="space-y-2">
                       <label className="text-sm font-medium text-neutral-600 font-arabic block text-right">الأيقونة</label>
                       <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-2xl bg-neutral-100 border-2 border-dashed border-neutral-200 relative group overflow-hidden flex items-center justify-center flex-shrink-0">
                            {icon ? (
                              <img src={icon} alt="Icon" className="w-full h-full object-cover" />
                            ) : (
                              <Plus size={20} className="text-neutral-300" />
                            )}
                            <input type="file" accept="image/*" onChange={handleIconUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                          </div>
                          <div className="text-right">
                             <p className="text-[10px] text-neutral-500 font-arabic">أيقونة مربعة</p>
                             <p className="text-[10px] text-neutral-400 font-arabic">PNG, JPG</p>
                          </div>
                       </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Scheduling (App Only) */}
            {step === 3 && (
              <motion.div 
                key="step3" 
                initial={{ opacity: 0, x: -20 }} 
                animate={{ opacity: 1, x: 0 }} 
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <div className="text-center mb-8">
                  <h3 className="text-lg font-bold font-arabic mb-2">موعد النشر</h3>
                  <p className="text-sm text-neutral-500 font-arabic">متى تريد أن يظهر تطبيقك للعامة؟</p>
                </div>

                <div className="flex flex-col gap-4 max-w-sm mx-auto">
                   <button 
                    onClick={() => setReleaseMode('now')}
                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                      releaseMode === 'now' ? 'border-blue-600 bg-blue-50 shadow-md' : 'border-neutral-100 hover:border-neutral-200'
                    }`}
                   >
                     <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${releaseMode === 'now' ? 'bg-blue-600 text-white' : 'bg-neutral-100 text-neutral-400'}`}>
                        <CheckCircle2 size={24} />
                     </div>
                     <div className="text-right">
                       <p className="font-bold font-arabic">نشر الآن</p>
                       <p className="text-xs text-neutral-500 font-arabic">سيظهر فوراً في المتجر</p>
                     </div>
                   </button>

                   <button 
                    onClick={() => setReleaseMode('schedule')}
                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                      releaseMode === 'schedule' ? 'border-amber-500 bg-amber-50 shadow-md' : 'border-neutral-100 hover:border-neutral-200'
                    }`}
                   >
                     <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${releaseMode === 'schedule' ? 'bg-amber-500 text-white' : 'bg-neutral-100 text-neutral-400'}`}>
                        <Calendar size={24} />
                     </div>
                     <div className="text-right">
                       <p className="font-bold font-arabic">جدولة النشر</p>
                       <p className="text-xs text-neutral-500 font-arabic">اختر تاريخاً مستقبلياً للنشر</p>
                     </div>
                   </button>

                   {releaseMode === 'schedule' && (
                     <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-4">
                        <Input 
                          type="date" 
                          label="تاريخ النشر" 
                          icon={Clock} 
                          value={releaseDate} 
                          onChange={setReleaseDate} 
                        />
                     </motion.div>
                   )}
                </div>

                <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl flex items-start gap-3 mt-8">
                   <div className="text-blue-600 mt-1"><CheckCircle2 size={18} /></div>
                   <p className="text-sm text-blue-800 font-arabic leading-relaxed">
                     سيتم التحقق من تطبيقك ونشره تلقائياً {releaseMode === 'now' ? 'فوراً' : 'في التاريخ المحدد'}. شكراً لمساهمتك في متجر حسن حسانين!
                   </p>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-neutral-100 bg-neutral-50 flex items-center justify-between">
          <Button variant="secondary" onClick={handleBack} disabled={step === 1} className="gap-2">
            <ChevronRight size={18} /> السابق
          </Button>
          
          {step === 3 || (step === 2 && type === 'website') ? (
            <Button onClick={submit} disabled={!canNext()} className="bg-green-600 hover:bg-green-700 shadow-green-500/20">
              تأكيد ونشر <CheckCircle2 size={18} />
            </Button>
          ) : (
            <Button onClick={handleNext} disabled={!canNext()} className="gap-2">
              التالي <ChevronLeft size={18} />
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
