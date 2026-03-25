import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Waves, 
  MapPin, 
  Camera, 
  QrCode, 
  Trophy, 
  ShoppingBag, 
  User, 
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Trash2,
  Coins,
  Map as MapIcon,
  LogIn,
  UserPlus,
  ChevronRight,
  ChevronLeft,
  Eye,
  EyeOff,
  Settings,
  Moon,
  Sun,
  Palette,
  Sparkles,
  Fish,
  Anchor,
  Shell,
  Wind
} from 'lucide-react';
import { cn } from './lib/utils';
import { validateCleaningPhotos, validateWeightQRCode } from './services/gemini';

// --- Types ---
interface AvatarConfig {
  base: string;
  eyes: string;
  mouth: string;
  accessory: string;
}

interface UserProfile {
  id: number;
  name: string;
  funName: string;
  tokens: number;
  weight: number;
  rank: number;
  email: string;
  cpf: string;
  avatar: AvatarConfig;
}

interface Beach {
  id: string;
  name: string;
  lat: number;
  lng: number;
  radius: number; // meters
}

interface ExchangePoint {
  id: string;
  name: string;
  city: string;
  address: string;
  lat: number;
  lng: number;
}

// --- Constants ---
const REGISTERED_BEACHES: Beach[] = [
  { id: '1', name: 'Praia do Rosa', lat: -28.123, lng: -48.645, radius: 500 },
  { id: '2', name: 'Praia da Joaquina', lat: -27.628, lng: -48.448, radius: 400 },
  { id: '3', name: 'Praia de Ipanema', lat: -22.983, lng: -43.204, radius: 600 },
];

const EXCHANGE_POINTS: ExchangePoint[] = [
  { id: 'p1', name: 'EcoPonto Boqueirão', city: 'Praia Grande', address: 'Av. Pres. Castelo Branco, 1200', lat: -24.011, lng: -46.412 },
  { id: 'p2', name: 'Surf Shop Santos', city: 'Santos', address: 'Av. Bartolomeu de Gusmão, 45', lat: -23.970, lng: -46.315 },
  { id: 'p3', name: 'Quiosque São Vicente', city: 'São Vicente', address: 'Av. Ayrton Senna da Silva, 500', lat: -23.975, lng: -46.385 },
  { id: 'p4', name: 'EcoPonto Tupi', city: 'Praia Grande', address: 'Av. Pres. Kennedy, 4500', lat: -24.025, lng: -46.450 },
  { id: 'p5', name: 'Posto 6 Santos', city: 'Santos', address: 'Orla da Praia, Canal 6', lat: -23.985, lng: -46.305 },
];

const AVATAR_OPTIONS = {
  bases: ['cyan', 'emerald', 'amber', 'rose', 'indigo', 'slate', 'orange', 'violet'],
  eyes: ['normal', 'cool', 'cute', 'surprised', 'tired', 'wink', 'angry', 'star'],
  mouths: ['smile', 'happy', 'flat', 'surprised', 'tongue', 'cool', 'sad', 'whistle'],
  accessories: ['none', 'surfboard', 'snorkel', 'trash-bag', 'crab', 'shell', 'anchor', 'fish', 'plastic-bottle', 'fishing-net', 'diver-mask', 'sea-star']
};

// --- Components ---

const AvatarPreview = ({ config, size = "md" }: { config?: AvatarConfig, size?: "sm" | "md" | "lg" | "xl" }) => {
  const defaultConfig: AvatarConfig = { base: 'cyan', eyes: 'normal', mouth: 'smile', accessory: 'none' };
  const activeConfig = config || defaultConfig;

  const sizeClasses = {
    sm: "w-12 h-12",
    md: "w-24 h-24",
    lg: "w-32 h-32",
    xl: "w-48 h-48"
  };

  const colorClasses: Record<string, string> = {
    cyan: "bg-cyan-400",
    emerald: "bg-emerald-400",
    amber: "bg-amber-400",
    rose: "bg-rose-400",
    indigo: "bg-indigo-400",
    slate: "bg-slate-400",
    orange: "bg-orange-400",
    violet: "bg-violet-400"
  };

  return (
    <div className={cn("relative flex flex-col items-center justify-center shrink-0", sizeClasses[size])}>
      {/* Character Head */}
      <div className={cn("relative w-[80%] h-[80%] rounded-full flex items-center justify-center overflow-hidden border-4 border-white dark:border-slate-800 shadow-lg z-10", colorClasses[activeConfig.base] || "bg-slate-400")}>
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
          {/* Eyes */}
          <div className="flex gap-2 mb-1">
            {activeConfig.eyes === 'normal' && <><div className="w-2 h-2 bg-slate-900 rounded-full"/><div className="w-2 h-2 bg-slate-900 rounded-full"/></>}
            {activeConfig.eyes === 'cool' && <div className="w-10 h-2 bg-slate-900 rounded-full"/>}
            {activeConfig.eyes === 'cute' && <><div className="w-3 h-3 bg-slate-900 rounded-full flex items-center justify-center"><div className="w-1 h-1 bg-white rounded-full -mt-1 -ml-1"/></div><div className="w-3 h-3 bg-slate-900 rounded-full flex items-center justify-center"><div className="w-1 h-1 bg-white rounded-full -mt-1 -ml-1"/></div></>}
            {activeConfig.eyes === 'surprised' && <><div className="w-3 h-3 border-2 border-slate-900 rounded-full"/><div className="w-3 h-3 border-2 border-slate-900 rounded-full"/></>}
            {activeConfig.eyes === 'tired' && <><div className="w-3 h-1 bg-slate-900 rounded-full"/><div className="w-3 h-1 bg-slate-900 rounded-full"/></>}
            {activeConfig.eyes === 'wink' && <><div className="w-2 h-2 bg-slate-900 rounded-full"/><div className="w-3 h-1 bg-slate-900 rounded-full mt-1"/></>}
            {activeConfig.eyes === 'angry' && <><div className="w-3 h-1 bg-slate-900 rounded-full rotate-12"/><div className="w-3 h-1 bg-slate-900 rounded-full -rotate-12"/></>}
            {activeConfig.eyes === 'star' && <><Sparkles className="w-3 h-3 text-slate-900"/><Sparkles className="w-3 h-3 text-slate-900"/></>}
          </div>
          {/* Mouth */}
          <div className="mt-1">
            {activeConfig.mouth === 'smile' && <div className="w-6 h-3 border-b-2 border-slate-900 rounded-full"/>}
            {activeConfig.mouth === 'happy' && <div className="w-8 h-4 bg-slate-900 rounded-b-full"/>}
            {activeConfig.mouth === 'flat' && <div className="w-6 h-0.5 bg-slate-900 rounded-full"/>}
            {activeConfig.mouth === 'surprised' && <div className="w-4 h-4 border-2 border-slate-900 rounded-full"/>}
            {activeConfig.mouth === 'tongue' && <div className="relative w-6 h-3 border-b-2 border-slate-900 rounded-full"><div className="absolute left-1/2 -bottom-1 w-2 h-2 bg-rose-400 rounded-full -translate-x-1/2"/></div>}
            {activeConfig.mouth === 'cool' && <div className="w-6 h-1 bg-slate-900 rounded-full rotate-3"/>}
            {activeConfig.mouth === 'sad' && <div className="w-6 h-3 border-t-2 border-slate-900 rounded-full mt-2"/>}
            {activeConfig.mouth === 'whistle' && <div className="w-2 h-2 border-2 border-slate-900 rounded-full"/>}
          </div>
        </div>
      </div>
      
      {/* Character Body */}
      <div className={cn("w-[60%] h-[40%] -mt-[20%] rounded-t-3xl border-x-4 border-t-4 border-white dark:border-slate-800 shadow-lg", colorClasses[activeConfig.base] || "bg-slate-400")} />

      {/* Accessory Overlay */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-20">
        {activeConfig.accessory === 'surfboard' && <Waves className="absolute bottom-4 w-12 h-12 text-white/40" />}
        {activeConfig.accessory === 'snorkel' && <div className="absolute right-2 top-4 w-1 h-12 bg-orange-400 rounded-full border border-white" />}
        {activeConfig.accessory === 'trash-bag' && <ShoppingBag className="absolute -right-2 bottom-4 w-8 h-8 text-slate-800" />}
        {activeConfig.accessory === 'crab' && <div className="absolute -left-1 bottom-8 w-6 h-4 bg-rose-500 rounded-full border border-white" />}
        {activeConfig.accessory === 'shell' && <Shell className="absolute -left-1 bottom-8 w-6 h-6 text-amber-100" />}
        {activeConfig.accessory === 'anchor' && <Anchor className="absolute right-0 bottom-8 w-6 h-6 text-slate-600" />}
        {activeConfig.accessory === 'fish' && <Fish className="absolute left-0 top-8 w-6 h-6 text-blue-500" />}
        {activeConfig.accessory === 'plastic-bottle' && <div className="absolute -right-1 bottom-6 w-4 h-8 bg-blue-200/50 rounded-md border border-white" />}
        {activeConfig.accessory === 'fishing-net' && <div className="absolute inset-0 border-2 border-slate-400/30 rounded-full border-dashed" />}
        {activeConfig.accessory === 'diver-mask' && <div className="absolute top-6 w-12 h-6 bg-blue-300/30 rounded-full border-2 border-slate-900" />}
        {activeConfig.accessory === 'sea-star' && <Sparkles className="absolute left-2 top-4 w-6 h-6 text-amber-400" />}
      </div>
    </div>
  );
};

const ProfileCustomization = ({ user, onUpdate, onBack, darkMode, toggleDarkMode }: { user: UserProfile, onUpdate: (data: Partial<UserProfile>) => void, onBack: () => void, darkMode: boolean, toggleDarkMode: () => void }) => {
  const [funName, setFunName] = useState(user.funName || "");
  const [avatar, setAvatar] = useState<AvatarConfig>(user.avatar || { base: 'cyan', eyes: 'normal', mouth: 'smile', accessory: 'none' });
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch('/api/user/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, funName, avatar })
      });
      const data = await res.json();
      if (data.success) {
        onUpdate({ funName, avatar });
        onBack();
      }
    } catch (err) {
      alert("Erro ao salvar perfil.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 pb-12">
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6 text-slate-600 dark:text-slate-400" />
        </button>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Personalizar Perfil</h2>
      </header>

      <div className="flex flex-col items-center gap-6">
        <AvatarPreview config={avatar} size="xl" />
        
        <div className="w-full space-y-2">
          <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Nome de Guardião Divertido</label>
          <div className="relative">
            <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-500" />
            <input 
              type="text" 
              placeholder="Ex: Tubarão Limpador"
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 pl-12 pr-12 focus:ring-2 focus:ring-cyan-500 outline-none transition-all dark:text-white"
              value={funName}
              onChange={e => setFunName(e.target.value)}
            />
            <button 
              onClick={() => {
                const adjectives = ["Tubarão", "Golfinho", "Sereia", "Caranguejo", "Tartaruga", "Polvo", "Baleia", "Peixe"];
                const nouns = ["Limpador", "Eco", "Guardião", "Verde", "do Mar", "da Praia", "Reciclador", "Azul"];
                const randomName = adjectives[Math.floor(Math.random() * adjectives.length)] + " " + nouns[Math.floor(Math.random() * nouns.length)];
                setFunName(randomName);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-cyan-600 hover:scale-110 transition-transform"
            >
              <Sparkles className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Palette className="w-4 h-4 text-cyan-500" /> Cor do Personagem
          </h3>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {AVATAR_OPTIONS.bases.map(base => (
              <button
                key={base}
                onClick={() => setAvatar({ ...avatar, base })}
                className={cn(
                  "w-10 h-10 rounded-full border-2 shrink-0 transition-all",
                  avatar.base === base ? "border-slate-900 dark:border-white scale-110 shadow-md" : "border-transparent",
                  {
                    'bg-cyan-400': base === 'cyan',
                    'bg-emerald-400': base === 'emerald',
                    'bg-amber-400': base === 'amber',
                    'bg-rose-400': base === 'rose',
                    'bg-indigo-400': base === 'indigo',
                    'bg-slate-400': base === 'slate',
                    'bg-orange-400': base === 'orange',
                    'bg-violet-400': base === 'violet'
                  }
                )}
              />
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Moon className="w-4 h-4 text-indigo-500" /> Preferências
          </h3>
          <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl">
            <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Modo Noturno</span>
            <button 
              onClick={toggleDarkMode}
              className={cn(
                "w-12 h-6 rounded-full transition-colors relative",
                darkMode ? "bg-cyan-600" : "bg-slate-200"
              )}
            >
              <div className={cn(
                "absolute top-1 w-4 h-4 rounded-full bg-white transition-all",
                darkMode ? "left-7" : "left-1"
              )} />
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Olhos</h3>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {AVATAR_OPTIONS.eyes.map(eyes => (
              <button
                key={eyes}
                onClick={() => setAvatar({ ...avatar, eyes })}
                className={cn(
                  "px-4 py-2 rounded-xl border-2 transition-all shrink-0 font-medium text-sm",
                  avatar.eyes === eyes ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white" : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400"
                )}
              >
                {eyes}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Boca</h3>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {AVATAR_OPTIONS.mouths.map(mouth => (
              <button
                key={mouth}
                onClick={() => setAvatar({ ...avatar, mouth })}
                className={cn(
                  "px-4 py-2 rounded-xl border-2 transition-all shrink-0 font-medium text-sm",
                  avatar.mouth === mouth ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white" : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400"
                )}
              >
                {mouth}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Acessórios do Mar</h3>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {AVATAR_OPTIONS.accessories.map(acc => (
              <button
                key={acc}
                onClick={() => setAvatar({ ...avatar, accessory: acc })}
                className={cn(
                  "px-4 py-2 rounded-xl border-2 transition-all shrink-0 font-medium text-sm",
                  avatar.accessory === acc ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white" : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400"
                )}
              >
                {acc}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={handleSave}
        disabled={isSaving}
        className="w-full bg-cyan-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {isSaving ? <Loader2 className="animate-spin" /> : "Salvar Guardião"}
      </button>
    </div>
  );
};

const Onboarding = ({ onFinish }: { onFinish: () => void }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const steps = [
    {
      title: "Bem-vindo ao ShoreClean",
      description: "Transforme sua paixão pelo mar em impacto real. Limpe praias e ganhe recompensas.",
      icon: Waves,
      color: "bg-cyan-500"
    },
    {
      title: "Geofencing & IA",
      description: "Validamos sua presença via GPS e analisamos suas fotos com inteligência artificial.",
      icon: Camera,
      color: "bg-emerald-500"
    },
    {
      title: "EcoTokens & Prêmios",
      description: "Troque seus quilos de lixo por ingressos, cupons e muito mais no nosso marketplace.",
      icon: Coins,
      color: "bg-amber-500"
    }
  ];

  return (
    <div className="fixed inset-0 bg-white dark:bg-slate-950 z-[100] flex flex-col items-center justify-center p-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="text-center space-y-8 max-w-xs"
        >
          <div className={cn("w-32 h-32 rounded-full flex items-center justify-center mx-auto text-white shadow-2xl", steps[currentStep].color)}>
            {React.createElement(steps[currentStep].icon, { className: "w-16 h-16" })}
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white leading-tight">{steps[currentStep].title}</h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">{steps[currentStep].description}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-16 flex gap-2">
        {steps.map((_, i) => (
          <div key={i} className={cn("h-1.5 rounded-full transition-all duration-300", i === currentStep ? "w-8 bg-cyan-600" : "w-2 bg-slate-200 dark:bg-slate-800")} />
        ))}
      </div>

      <div className="mt-12 flex gap-4 w-full max-w-xs">
        {currentStep > 0 && (
          <button onClick={() => setCurrentStep(s => s - 1)} className="flex-1 py-4 text-slate-400 font-bold">
            Voltar
          </button>
        )}
        <button 
          onClick={() => currentStep === steps.length - 1 ? onFinish() : setCurrentStep(s => s + 1)}
          className="flex-[2] bg-slate-900 dark:bg-white dark:text-slate-900 text-white py-4 rounded-2xl font-bold text-lg shadow-xl"
        >
          {currentStep === steps.length - 1 ? "Começar Agora" : "Próximo"}
        </button>
      </div>
    </div>
  );
};

const AuthScreen = ({ onAuth }: { onAuth: (user: UserProfile) => void }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [formData, setFormData] = useState({ name: '', email: '', cpf: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const endpoint = mode === 'login' ? '/api/login' : '/api/register';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        onAuth(data.user);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Erro de conexão. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-50 dark:bg-slate-950 z-[90] flex flex-col p-8 overflow-y-auto">
      <div className="flex items-center gap-2 text-cyan-600 font-black text-2xl mb-12">
        <Waves className="w-10 h-10" />
        <span>ShoreClean</span>
      </div>

      <div className="space-y-2 mb-8">
        <h2 className="text-3xl font-black text-slate-900 dark:text-white">
          {mode === 'login' ? 'Bem-vindo de volta!' : 'Crie sua conta'}
        </h2>
        <p className="text-slate-500 dark:text-slate-400">
          {mode === 'login' ? 'Entre para continuar sua jornada.' : 'Junte-se a milhares de guardiões.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'register' && (
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Nome Completo</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                required
                type="text" 
                placeholder="Ex: Lucas Surf"
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-cyan-500 outline-none transition-all dark:text-white"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          </div>
        )}

        {mode === 'register' && (
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">E-mail</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                required
                type="email" 
                placeholder="seu@email.com"
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-cyan-500 outline-none transition-all dark:text-white"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>
        )}

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">CPF</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              required
              type="text" 
              placeholder="000.000.000-00"
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-cyan-500 outline-none transition-all dark:text-white"
              value={formData.cpf}
              onChange={e => setFormData({ ...formData, cpf: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Senha</label>
          <div className="relative">
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
            <input 
              required
              type={showPassword ? "text" : "password"} 
              placeholder="••••••••"
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 px-4 focus:ring-2 focus:ring-cyan-500 outline-none transition-all dark:text-white"
              value={formData.password}
              onChange={e => setFormData({ ...formData, password: e.target.value })}
            />
          </div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}

        <button 
          disabled={isLoading}
          className="w-full bg-slate-900 dark:bg-white dark:text-slate-900 text-white py-4 rounded-2xl font-bold text-lg shadow-xl flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isLoading ? <Loader2 className="animate-spin" /> : (mode === 'login' ? 'Entrar' : 'Criar Conta')}
        </button>
      </form>

      <div className="mt-8 text-center">
        <button 
          onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
          className="text-slate-500 font-medium"
        >
          {mode === 'login' ? 'Não tem uma conta? ' : 'Já tem uma conta? '}
          <span className="text-cyan-600 font-bold">{mode === 'login' ? 'Cadastre-se' : 'Faça Login'}</span>
        </button>
      </div>
    </div>
  );
};

const MapView = () => {
  const [selectedPoint, setSelectedPoint] = useState<ExchangePoint | null>(null);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Pontos de Troca</h2>
        <MapIcon className="w-6 h-6 text-cyan-600" />
      </div>

      {/* Visual Map Mockup */}
      <div className="relative bg-slate-200 dark:bg-slate-800 w-full h-80 rounded-3xl overflow-hidden border-4 border-white dark:border-slate-900 shadow-inner">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/map/800/800')] opacity-30 mix-blend-multiply grayscale" />
        
        {/* Coastal Line Mockup */}
        <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-cyan-400 opacity-50 blur-sm -translate-x-1/2" />

        {EXCHANGE_POINTS.map(point => (
          <button
            key={point.id}
            onClick={() => setSelectedPoint(point)}
            className={cn(
              "absolute w-8 h-8 -translate-x-1/2 -translate-y-1/2 transition-all duration-300",
              selectedPoint?.id === point.id ? "scale-125 z-20" : "hover:scale-110 z-10"
            )}
            style={{ 
              top: `${50 + (point.lat + 24) * 500}%`, 
              left: `${50 + (point.lng + 46.4) * 500}%` 
            }}
          >
            <div className={cn(
              "w-full h-full rounded-full flex items-center justify-center shadow-lg border-2 border-white dark:border-slate-900",
              selectedPoint?.id === point.id ? "bg-cyan-600 text-white" : "bg-white dark:bg-slate-700 text-cyan-600"
            )}>
              <MapPin className="w-4 h-4" />
            </div>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Locais Recomendados</h3>
        <div className="space-y-3">
          {EXCHANGE_POINTS.map(point => (
            <button 
              key={point.id}
              onClick={() => setSelectedPoint(point)}
              className={cn(
                "w-full text-left p-4 rounded-2xl border transition-all",
                selectedPoint?.id === point.id ? "bg-cyan-50 dark:bg-cyan-950/30 border-cyan-200 dark:border-cyan-800 shadow-sm" : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
              )}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{point.name}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{point.city} • {point.address}</p>
                </div>
                <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded-lg">
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedPoint && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-24 left-6 right-6 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 z-50"
          >
            <button 
              onClick={() => setSelectedPoint(null)}
              className="absolute right-4 top-4 text-slate-400"
            >
              <ChevronLeft className="w-6 h-6 rotate-90" />
            </button>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/50 rounded-2xl flex items-center justify-center text-cyan-600">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-slate-900 dark:text-white">{selectedPoint.name}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">{selectedPoint.city}</p>
              </div>
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">{selectedPoint.address}</p>
            <button className="w-full bg-cyan-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2">
              Como Chegar <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Navbar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => (
  <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 px-4 py-3 flex justify-between items-center z-50 md:top-0 md:bottom-auto md:border-b md:border-t-0">
    <div className="flex items-center gap-2 text-cyan-600 font-bold text-xl md:mr-8">
      <Waves className="w-8 h-8" />
      <span className="hidden md:block">ShoreClean</span>
    </div>
    <div className="flex flex-1 justify-around md:justify-end md:gap-8">
      {[
        { id: 'home', icon: User, label: 'Perfil' },
        { id: 'clean', icon: Trash2, label: 'Limpar' },
        { id: 'map', icon: MapIcon, label: 'Mapa' },
        { id: 'market', icon: ShoppingBag, label: 'Loja' },
        { id: 'rank', icon: Trophy, label: 'Ranking' },
      ].map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          className={cn(
            "flex flex-col items-center gap-1 transition-colors",
            activeTab === item.id ? "text-cyan-600" : "text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
          )}
        >
          <item.icon className="w-6 h-6" />
          <span className="text-[10px] font-medium uppercase tracking-wider">{item.label}</span>
        </button>
      ))}
    </div>
  </nav>
);

const Dashboard = ({ user, onEditProfile, darkMode, toggleDarkMode }: { user: UserProfile | null, onEditProfile: () => void, darkMode: boolean, toggleDarkMode: () => void }) => {
  if (!user) return null;
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <AvatarPreview config={user.avatar} size="sm" />
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{user.funName || user.name}</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Guardião Nível {Math.floor(user.tokens / 500) + 1}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={toggleDarkMode}
            className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 transition-colors"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button 
            onClick={onEditProfile}
            className="w-10 h-10 rounded-full bg-cyan-100 dark:bg-cyan-900/50 flex items-center justify-center text-cyan-600 dark:text-cyan-400 transition-colors"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-cyan-600 p-6 rounded-3xl text-white shadow-xl shadow-cyan-200 dark:shadow-none">
          <div className="flex items-center gap-2 mb-2 opacity-80">
            <Coins className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">EcoTokens</span>
          </div>
          <div className="text-4xl font-black">{user.tokens}</div>
        </div>
        <div className="bg-emerald-500 p-6 rounded-3xl text-white shadow-xl shadow-emerald-200 dark:shadow-none">
          <div className="flex items-center gap-2 mb-2 opacity-80">
            <Trash2 className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">Resíduos (Kg)</span>
          </div>
          <div className="text-4xl font-black">{user.weight.toFixed(1)}</div>
        </div>
      </div>

      <section className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
        <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          Seu Status
        </h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Posição Global</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">#{user.rank}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-500 dark:text-slate-400">Próximo Nível</p>
            <div className="w-32 h-2 bg-slate-100 dark:bg-slate-800 rounded-full mt-2 overflow-hidden">
              <div 
                className="h-full bg-cyan-500" 
                style={{ width: `${(user.tokens % 500) / 5}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="bg-slate-900 dark:bg-slate-800 p-6 rounded-3xl text-white overflow-hidden relative">
        <div className="relative z-10">
          <h3 className="font-bold text-xl mb-2">Desafio da Semana</h3>
          <p className="text-slate-400 text-sm mb-4">Colete 5kg na Praia do Rosa e ganhe 200 EcoTokens extras!</p>
          <button className="bg-white text-slate-900 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
            Aceitar <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <Waves className="absolute -right-8 -bottom-8 w-40 h-40 text-slate-800 dark:text-slate-700 opacity-50" />
      </div>
    </div>
  );
};

const CleaningSession = ({ onComplete }: { onComplete: (w: number, t: number) => void }) => {
  const [step, setStep] = useState<'geo' | 'before' | 'after' | 'qr' | 'success'>('geo');
  const [location, setLocation] = useState<GeolocationPosition | null>(null);
  const [activeBeach, setActiveBeach] = useState<Beach | null>(null);
  const [beforePhoto, setBeforePhoto] = useState<string | null>(null);
  const [afterPhoto, setAfterPhoto] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [weight, setWeight] = useState(0);

  const checkLocation = () => {
    setIsProcessing(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation(pos);
        // Mock check for demo: always find a beach if nearby
        const beach = REGISTERED_BEACHES[0]; 
        setActiveBeach(beach);
        setStep('before');
        setIsProcessing(false);
      },
      (err) => {
        console.error(err);
        setIsProcessing(false);
        alert("Erro ao obter localização. Verifique as permissões.");
      }
    );
  };

  const handlePhoto = (type: 'before' | 'after', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (type === 'before') {
          setBeforePhoto(reader.result as string);
          setStep('after');
        } else {
          setAfterPhoto(reader.result as string);
          setStep('qr');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleQR = async () => {
    setIsProcessing(true);
    // Simulate QR scan and AI validation
    const aiResult = await validateCleaningPhotos(beforePhoto!, afterPhoto!);
    const qrResult = await validateWeightQRCode("SHORECLEAN_SCALE_5.2");
    
    if (aiResult.isValid && qrResult.success) {
      const earnedTokens = Math.round(qrResult.weight * 10);
      setWeight(qrResult.weight);
      onComplete(qrResult.weight, earnedTokens);
      setStep('success');
    } else {
      alert("Validação falhou. Tente novamente.");
    }
    setIsProcessing(false);
  };

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-8 p-4">
      <AnimatePresence mode="wait">
        {step === 'geo' && (
          <motion.div 
            key="geo"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="space-y-6"
          >
            <div className="w-24 h-24 bg-cyan-100 dark:bg-cyan-900/50 rounded-full flex items-center justify-center mx-auto text-cyan-600">
              <MapPin className="w-12 h-12" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Validar Localização</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2">Precisamos confirmar que você está em uma praia cadastrada.</p>
            </div>
            <button 
              onClick={checkLocation}
              disabled={isProcessing}
              className="w-full bg-cyan-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-cyan-100 dark:shadow-none flex items-center justify-center gap-2"
            >
              {isProcessing ? <Loader2 className="animate-spin" /> : "Verificar Presença"}
            </button>
          </motion.div>
        )}

        {step === 'before' && (
          <motion.div key="before" className="space-y-6">
            <div className="w-24 h-24 bg-amber-100 dark:bg-amber-900/50 rounded-full flex items-center justify-center mx-auto text-amber-600">
              <Camera className="w-12 h-12" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Foto do "Antes"</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2">Registre o estado inicial da área na {activeBeach?.name}.</p>
            </div>
            <label className="block w-full bg-slate-900 dark:bg-white dark:text-slate-900 text-white py-4 rounded-2xl font-bold text-lg cursor-pointer">
              Tirar Foto
              <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => handlePhoto('before', e)} />
            </label>
          </motion.div>
        )}

        {step === 'after' && (
          <motion.div key="after" className="space-y-6">
            <div className="w-24 h-24 bg-emerald-100 dark:bg-emerald-900/50 rounded-full flex items-center justify-center mx-auto text-emerald-600">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Foto do "Depois"</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2">Mostre o resultado da sua limpeza!</p>
            </div>
            <label className="block w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg cursor-pointer">
              Tirar Foto
              <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => handlePhoto('after', e)} />
            </label>
          </motion.div>
        )}

        {step === 'qr' && (
          <motion.div key="qr" className="space-y-6">
            <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-600 dark:text-slate-400">
              <QrCode className="w-12 h-12" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Validar Peso</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2">Escaneie o QR Code na balança inteligente parceira.</p>
            </div>
            <button 
              onClick={handleQR}
              disabled={isProcessing}
              className="w-full bg-slate-900 dark:bg-white dark:text-slate-900 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2"
            >
              {isProcessing ? <Loader2 className="animate-spin" /> : "Escanear QR Code"}
            </button>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div key="success" className="space-y-6">
            <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mx-auto text-white">
              <Trophy className="w-12 h-12" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white">Missão Cumprida!</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2">Você coletou {weight.toFixed(1)}kg de resíduos.</p>
              <div className="mt-4 inline-block bg-cyan-100 dark:bg-cyan-900/50 text-cyan-700 dark:text-cyan-300 px-4 py-2 rounded-full font-bold">
                +{Math.round(weight * 10)} EcoTokens
              </div>
            </div>
            <button 
              onClick={() => setStep('geo')}
              className="w-full border-2 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 py-4 rounded-2xl font-bold text-lg"
            >
              Nova Jornada
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Marketplace = () => {
  const OFFERS = [
    { id: 1, title: 'Ingresso Festival Maré', cost: 1500, image: 'https://picsum.photos/seed/festival/400/200' },
    { id: 2, title: 'Cupom 30% Surfwear', cost: 500, image: 'https://picsum.photos/seed/surf/400/200' },
    { id: 3, title: 'Recarga Celular R$20', cost: 800, image: 'https://picsum.photos/seed/mobile/400/200' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Marketplace</h2>
      <div className="grid gap-4">
        {OFFERS.map(offer => (
          <div key={offer.id} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
            <img src={offer.image} alt={offer.title} className="w-full h-32 object-cover" referrerPolicy="no-referrer" />
            <div className="p-4 flex justify-between items-center">
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">{offer.title}</h4>
                <div className="flex items-center gap-1 text-cyan-600 font-bold text-sm">
                  <Coins className="w-3 h-3" />
                  {offer.cost}
                </div>
              </div>
              <button className="bg-slate-900 dark:bg-white dark:text-slate-900 text-white px-4 py-2 rounded-full text-xs font-bold">
                Trocar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Ranking = () => {
  const [ranking, setRanking] = useState<UserProfile[]>([]);

  useEffect(() => {
    fetch('/api/ranking').then(res => res.json()).then(setRanking);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Guardiões da Costa</h2>
        <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Top 10 Março</span>
      </div>
      
      <div className="space-y-3">
        {ranking.map((r, i) => (
          <div 
            key={r.id} 
            className={cn(
              "flex items-center justify-between p-4 rounded-2xl border",
              i === 0 ? "bg-amber-50 dark:bg-amber-950/30 border-amber-100 dark:border-amber-900" : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800"
            )}
          >
            <div className="flex items-center gap-4">
              <span className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center font-bold",
                i === 0 ? "bg-amber-400 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
              )}>
                {i + 1}
              </span>
              <div className="flex items-center gap-3">
                <AvatarPreview config={r.avatar} size="sm" />
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{r.funName || r.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{r.weight.toFixed(1)}kg coletados</p>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-cyan-600">{r.tokens}</p>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">EcoTokens</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem('shoreclean_onboarding');
    if (!hasSeenOnboarding) {
      setShowOnboarding(true);
    }

    const savedUser = localStorage.getItem('shoreclean_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      if (!parsedUser.avatar) {
        parsedUser.avatar = { base: 'cyan', eyes: 'normal', mouth: 'smile', accessory: 'none' };
        localStorage.setItem('shoreclean_user', JSON.stringify(parsedUser));
      }
      setUser(parsedUser);
    }

    const savedDarkMode = localStorage.getItem('shoreclean_darkmode') === 'true';
    setDarkMode(savedDarkMode);
    if (savedDarkMode) {
      document.documentElement.classList.add('dark');
    }

    setIsAuthReady(true);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('shoreclean_darkmode', String(newMode));
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleOnboardingFinish = () => {
    localStorage.setItem('shoreclean_onboarding', 'true');
    setShowOnboarding(false);
  };

  const handleAuth = (userData: UserProfile) => {
    setUser(userData);
    localStorage.setItem('shoreclean_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('shoreclean_user');
  };

  const handleUpdateProfile = (data: Partial<UserProfile>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('shoreclean_user', JSON.stringify(updatedUser));
    }
  };

  const handleSessionComplete = async (weight: number, tokens: number) => {
    if (!user) return;
    const res = await fetch('/api/session/complete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ weight, tokens, userId: user.id })
    });
    const data = await res.json();
    if (data.success) {
      const updatedUser = { ...user, tokens: user.tokens + tokens, weight: user.weight + weight };
      setUser(updatedUser);
      localStorage.setItem('shoreclean_user', JSON.stringify(updatedUser));
    }
  };

  if (!isAuthReady) return null;

  if (showOnboarding) {
    return <Onboarding onFinish={handleOnboardingFinish} />;
  }

  if (!user) {
    return <AuthScreen onAuth={handleAuth} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24 md:pt-20 transition-colors duration-300">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-md mx-auto p-6">
        <AnimatePresence mode="wait">
          {isEditingProfile ? (
            <ProfileCustomization 
              key="custom" 
              user={user} 
              onUpdate={handleUpdateProfile} 
              onBack={() => setIsEditingProfile(false)} 
              darkMode={darkMode}
              toggleDarkMode={toggleDarkMode}
            />
          ) : (
            <>
              {activeTab === 'home' && (
                <div key="home">
                  <Dashboard 
                    user={user} 
                    onEditProfile={() => setIsEditingProfile(true)} 
                    darkMode={darkMode}
                    toggleDarkMode={toggleDarkMode}
                  />
                  <button 
                    onClick={handleLogout}
                    className="w-full mt-8 py-4 text-slate-400 dark:text-slate-500 font-bold text-sm border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl"
                  >
                    Sair da Conta
                  </button>
                </div>
              )}
              {activeTab === 'clean' && <CleaningSession key="clean" onComplete={handleSessionComplete} />}
              {activeTab === 'map' && <MapView key="map" />}
              {activeTab === 'market' && <Marketplace key="market" />}
              {activeTab === 'rank' && <Ranking key="rank" />}
            </>
          )}
        </AnimatePresence>
      </main>

      {/* Background Decoration */}
      <div className="fixed top-0 left-0 w-full h-64 bg-gradient-to-b from-cyan-50 dark:from-cyan-950/20 to-transparent -z-10" />
    </div>
  );
}
