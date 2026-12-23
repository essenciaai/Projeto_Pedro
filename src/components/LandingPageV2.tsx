import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight,
  ArrowDown,
  CheckCircle2, 
  ShieldCheck, 
  TrendingUp, 
  Users, 
  EyeOff, 
  Lightbulb,
  Target,
  BarChart3,
  Layers,
  ChevronRight,
  Hexagon,
  RefreshCw,
  MessageSquareOff,
  X,
  UserCheck,
  Zap,
  Search,
  Activity
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';

const Logo = ({ className = "w-8 h-8", src = "/logo-1.png" }: { className?: string; src?: string }) => (
  <img src={src} alt="Logo" className={className} />
);

const Section = ({ children, className = "", id = "", dark = false }: { children: React.ReactNode, className?: string, id?: string, dark?: boolean }) => (
  <section id={id} className={`py-24 px-6 md:px-12 lg:px-24 relative ${dark ? 'bg-brand-navy text-white' : 'bg-white text-brand-navy'} ${className}`}>
    <div className="max-w-7xl mx-auto">
      {children}
    </div>
  </section>
);

const IcebergDiagram = () => (
  <div className="relative w-full max-w-md mx-auto aspect-square flex items-center justify-center">
    <svg viewBox="0 0 400 400" className="w-full h-full">
      {/* Water Line */}
      <line x1="20" y1="180" x2="380" y2="180" stroke="currentColor" strokeWidth="2" strokeDasharray="8 4" className="text-brand-orange" />
      <text x="380" y="170" textAnchor="end" className="text-[10px] font-bold uppercase tracking-widest fill-brand-orange">Linha da Visibilidade</text>
      
      {/* Iceberg Top */}
      <path d="M200 40 L260 180 L140 180 Z" fill="currentColor" className="text-brand-navy opacity-20" />
      <path d="M200 40 L230 180 L170 180 Z" fill="currentColor" className="text-brand-navy opacity-40" />
      <text x="200" y="130" textAnchor="middle" className="text-xs font-bold fill-brand-navy">O QUE VOCÊ MEDE</text>
      <text x="200" y="150" textAnchor="middle" className="text-[10px] fill-brand-slate italic">Indicadores, Metas, Relatórios</text>

      {/* Iceberg Bottom */}
      <path d="M140 180 L200 360 L260 180 Z" fill="currentColor" className="text-brand-navy opacity-10" />
      <path d="M100 180 L200 380 L300 180 Z" fill="currentColor" className="text-brand-navy opacity-5" />
      
      <g className="animate-pulse">
        <text x="200" y="240" textAnchor="middle" className="text-sm font-bold fill-brand-navy">O QUE NINGUÉM FALA</text>
        <text x="200" y="265" textAnchor="middle" className="text-[10px] fill-brand-slate">Falhas Ocultas, Ideias Retidas, Riscos Silenciosos</text>
      </g>
      
      {/* Labels */}
      <circle cx="200" cy="40" r="4" className="fill-brand-orange" />
      <circle cx="200" cy="380" r="4" className="fill-brand-orange" />
    </svg>
  </div>
);

const FrameworkDiagram = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl mx-auto mt-12">
    {[
      { title: "Segurança", icon: ShieldCheck, color: "bg-brand-navy", text: "Base para a confiança e exposição de problemas." },
      { title: "Engajamento", icon: Users, color: "bg-brand-orange", text: "Contribuição ativa além do mínimo necessário." },
      { title: "Excelência", icon: TrendingUp, color: "bg-brand-navy", text: "Resultado operacional de alta performance." }
    ].map((item, i) => (
      <div key={i} className="relative group">
        <div className={`${item.color} p-8 text-white h-full flex flex-col items-center text-center transition-transform hover:-translate-y-2`}>
          <item.icon className="w-10 h-10 mb-4 opacity-80" />
          <h4 className="text-lg font-bold mb-2 uppercase tracking-wider">{item.title}</h4>
          <p className="text-xs opacity-70 leading-relaxed">{item.text}</p>
        </div>
        {i < 2 && (
          <div className="hidden md:block absolute top-1/2 -right-4 -translate-y-1/2 z-10">
            <ChevronRight className="w-8 h-8 text-brand-orange" />
          </div>
        )}
      </div>
    ))}
  </div>
);

const ViciousCycleDiagram = () => {
  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians)
    };
  };

  const describeArc = (x: number, y: number, innerRadius: number, outerRadius: number, startAngle: number, endAngle: number) => {
    const startInner = polarToCartesian(x, y, innerRadius, startAngle);
    const endInner = polarToCartesian(x, y, innerRadius, endAngle - 8);
    const startOuter = polarToCartesian(x, y, outerRadius, startAngle);
    const endOuter = polarToCartesian(x, y, outerRadius, endAngle - 8);
    const tip = polarToCartesian(x, y, (innerRadius + outerRadius) / 2, endAngle);
    const largeArcFlag = (endAngle - 8) - startAngle <= 180 ? "0" : "1";

    return [
      "M", startOuter.x, startOuter.y,
      "A", outerRadius, outerRadius, 0, largeArcFlag, 1, endOuter.x, endOuter.y,
      "L", tip.x, tip.y,
      "L", endInner.x, endInner.y,
      "A", innerRadius, innerRadius, 0, largeArcFlag, 0, startInner.x, startInner.y,
      "Z"
    ].join(" ");
  };

  const describeTextPath = (x: number, y: number, radius: number, startAngle: number, endAngle: number) => {
    const start = polarToCartesian(x, y, radius, startAngle);
    const end = polarToCartesian(x, y, radius, endAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    return [
      "M", start.x, start.y,
      "A", radius, radius, 0, largeArcFlag, 1, end.x, end.y
    ].join(" ");
  };

  return (
    <div className="relative w-full max-w-sm mx-auto aspect-square flex items-center justify-center my-4">
      <svg viewBox="0 0 400 400" className="w-full h-full">
        <defs>
          <filter id="shadow-vicious" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
            <feOffset dx="2" dy="2" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.2" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <path id="path1" d={describeTextPath(200, 200, 123, -90, 0)} />
          <path id="path2" d={describeTextPath(200, 200, 123, 0, 90)} />
          <path id="path3" d={describeTextPath(200, 200, 123, 90, 180)} />
          <path id="path4" d={describeTextPath(200, 200, 123, 180, 270)} />
        </defs>

        <g>
          {/* Segment 1: Mais Indicadores (Blue) */}
          <path d={describeArc(200, 200, 94, 153, -90, 0)} fill="#3B82F6" filter="url(#shadow-vicious)" />
          <text className="fill-white text-[13px] font-bold uppercase tracking-widest">
            <textPath href="#path1" startOffset="50%" textAnchor="middle">Mais Indicadores</textPath>
          </text>

          {/* Segment 2: Mais Reuniões (Red) */}
          <path d={describeArc(200, 200, 94, 153, 0, 90)} fill="#EF4444" filter="url(#shadow-vicious)" />
          <text className="fill-white text-[13px] font-bold uppercase tracking-widest">
            <textPath href="#path2" startOffset="50%" textAnchor="middle">Mais Reuniões</textPath>
          </text>

          {/* Segment 3: Mais Processos (Grey) */}
          <path d={describeArc(200, 200, 94, 153, 90, 180)} fill="#6B7280" filter="url(#shadow-vicious)" />
          <text className="fill-white text-[13px] font-bold uppercase tracking-widest">
            <textPath href="#path3" startOffset="50%" textAnchor="middle">Mais Processos</textPath>
          </text>

          {/* Segment 4: Mais Cobrança (Orange) */}
          <path d={describeArc(200, 200, 94, 153, 180, 270)} fill="#F97316" filter="url(#shadow-vicious)" />
          <text className="fill-white text-[13px] font-bold uppercase tracking-widest">
            <textPath href="#path4" startOffset="50%" textAnchor="middle">Mais Cobrança</textPath>
          </text>

          {/* Circular Arrows */}
          <g stroke="white" strokeWidth="2" fill="none" opacity="0.7">
            {/* Arrow 1: from Indicadores to Reuniões */}
            <path d="M 200 120 A 80 80 0 0 1 280 200" markerEnd="url(#arrowhead)" />
            {/* Arrow 2: from Reuniões to Processos */}
            <path d="M 280 200 A 80 80 0 0 1 200 280" markerEnd="url(#arrowhead)" />
            {/* Arrow 3: from Processos to Cobrança */}
            <path d="M 200 280 A 80 80 0 0 1 120 200" markerEnd="url(#arrowhead)" />
            {/* Arrow 4: from Cobrança to Indicadores */}
            <path d="M 120 200 A 80 80 0 0 1 200 120" markerEnd="url(#arrowhead)" />
          </g>

          {/* Arrow marker definition */}
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="white" opacity="0.7" />
            </marker>
          </defs>
        </g>
      </svg>
    </div>
  );
};

const InvisibleGapIllustration = () => (
  <div className="relative w-full aspect-video bg-brand-navy/5 border border-brand-border overflow-hidden flex items-center justify-center">
    <svg viewBox="0 0 600 300" className="w-full h-full">
      {/* Grid background */}
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-brand-border" />
      </pattern>
      <rect width="100%" height="100%" fill="url(#grid)" />

      {/* Visible Line */}
      <path d="M0 150 Q150 140 300 150 T600 150" fill="none" stroke="currentColor" strokeWidth="4" className="text-brand-navy opacity-20" />
      <text x="20" y="140" className="text-[10px] font-bold fill-brand-navy opacity-40 uppercase tracking-widest">Performance Visível</text>

      {/* Potential Gap */}
      <path d="M0 80 Q150 60 300 80 T600 80" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="8 4" className="text-brand-orange opacity-40" />
      <text x="20" y="70" className="text-[10px] font-bold fill-brand-orange uppercase tracking-widest">Potencial Real</text>

      {/* The Gap */}
      <path d="M300 85 L300 145" stroke="currentColor" strokeWidth="1" markerEnd="url(#arrowhead)" markerStart="url(#arrowhead)" className="text-brand-orange" />
      <text x="315" y="120" className="text-[12px] font-bold fill-brand-orange uppercase tracking-widest">Gargalo do Silêncio</text>

      {/* Obscured elements */}
      <g className="opacity-30">
        <circle cx="100" cy="220" r="15" fill="currentColor" className="text-brand-navy" />
        <circle cx="450" cy="250" r="20" fill="currentColor" className="text-brand-navy" />
        <rect x="250" y="210" width="30" height="30" fill="currentColor" className="text-brand-navy" />
      </g>
      <text x="300" y="260" textAnchor="middle" className="text-[10px] font-bold fill-brand-navy opacity-40 uppercase tracking-[4px]">O QUE VOCÊ NÃO VÊ</text>
    </svg>
  </div>
);

export default function LandingPageV2() {
  const [formData, setFormData] = useState({ nome: '', email: '', telefone: '', tipo: '' });

  const dialog = React.useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<'idle'|'invalid'|'sending'|'sent'|'error'>('idle');
  const checkout = import.meta.env.VITE_EBOOK_CHECKOUT_URL?.trim();
  const price = import.meta.env.VITE_EBOOK_PRICE?.trim();
  const available = price && checkout && URL.canParse(checkout) && new URL(checkout).protocol === 'https:';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === 'sending') return;
    if (!formData.nome.trim() || !formData.tipo || formData.telefone.replace(/\D/g, '').length < 8) {
      setStatus('invalid');
      return;
    }
    setStatus('sending');
    try {
      const { getSupabase } = await import('@/lib/supabase');
      const { error } = await getSupabase().from('respostas').insert({
        ...formData, nome: formData.nome.trim(), telefone: formData.telefone.trim(),
        email: formData.email.trim(), q12_como_avancar: 'Consultoria personalizada'
      });
      if (error) throw error;
      setFormData({ nome: '', email: '', telefone: '', tipo: '' });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="min-h-screen font-sans selection:bg-brand-orange selection:text-white">
      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-brand-border z-50 px-3 md:px-6 py-3">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Logo className="w-10 h-10" />
          </div>
          <div className="grid grid-cols-[auto_auto] md:flex gap-x-3 gap-y-1 md:gap-8 text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-brand-slate">
            <a href="#problema" className="hover:text-brand-orange transition-colors cursor-pointer">O problema</a>
            <a href="#impacto" className="hover:text-brand-orange transition-colors cursor-pointer">Impacto</a>
            <a href="#programa" className="hover:text-brand-orange transition-colors cursor-pointer">A metodologia</a>
            <a href="#formas-de-aplicacao" className="hover:text-brand-orange">Formas de aplicação</a>
          </div>
          <div className="w-10 hidden md:block"></div>
        </div>
      </nav>

      {/* BLOCO 1: HERO SECTION */}
      <Section className="pt-40 pb-32 overflow-hidden text-center">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-navy leading-[1.1] mb-8 tracking-tight">
              Liderança para Engajamento<br />e Excelência Organizacional
            </h1>
            <p className="text-xl text-brand-slate leading-relaxed mb-10 mx-auto max-w-2xl">
              Uma metodologia para transformar contribuição humana em clareza operacional, melhoria contínua e evolução consistente dentro da operação.
            </p>
            <div className="flex justify-center gap-4">
              <Button 
                size="lg" 
                className="bg-brand-orange hover:bg-brand-orange/90 text-brand-navy max-w-full min-w-0 whitespace-normal h-auto px-4 py-5 text-xs md:text-sm font-bold uppercase tracking-widest rounded-none"
                onClick={() => document.getElementById('formas-de-aplicacao')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Conheça as formas de aplicação
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* BLOCO 2: O DIAGNÓSTICO */}
      <Section id="problema" className="bg-brand-light border-y border-brand-border">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <IcebergDiagram />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-xs font-bold uppercase tracking-[2px] text-brand-orange mb-4">O Diagnóstico</h2>
            <h3 className="text-4xl font-bold text-brand-navy mb-8 leading-tight">
              O problema que os indicadores não medem
            </h3>
            <div className="space-y-6 text-brand-slate leading-relaxed">
              <p>
                Nem sempre é falta de processo, treinamentos ou gestão. Parte do que limita a operação não aparece nos indicadores.
              </p>
              <p>
                Está no problema que ninguém leva adiante. Na falha que fica no dia a dia. Na informação que nunca chega até quem decide.
              </p>
              <p className="text-xl font-bold text-brand-navy">
                E isso não acontece necessariamente por falta de capacidade. Muitas vezes, acontece porque as pessoas não se sentem seguras para falar.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* BLOCO 3: O QUE ACONTECE COM O TIME */}
      <Section id="impacto" className="bg-white">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold uppercase tracking-[2px] text-brand-orange mb-4">Impacto Organizacional</h2>
          <h3 className="text-4xl font-bold text-brand-navy mb-6">Sem segurança, o time trava.</h3>
          <p className="text-xl text-brand-slate max-w-2xl mx-auto">
            As pessoas fazem só o essencial.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { title: "Não sugerem", desc: "Ideias de melhoria morrem antes de serem ditas.", icon: Lightbulb, color: "border-t-4 border-t-brand-orange" },
            { title: "Não questionam", desc: "Falhas óbvias são ignoradas para evitar conflito.", icon: Users, color: "border-t-4 border-t-brand-navy" },
            { title: "Não antecipam", desc: "Riscos são percebidos, mas não comunicados.", icon: Target, color: "border-t-4 border-t-brand-orange" },
            { title: "Não contribuem", desc: "A inteligência coletiva é desperdiçada.", icon: BarChart3, color: "border-t-4 border-t-brand-navy" }
          ].map((item, i) => (
            <Card key={i} className={`rounded-none border-brand-border shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${item.color}`}>
              <CardContent className="p-10 flex flex-col items-center text-center">
                <div className="p-4 bg-brand-navy/5 rounded-full mb-6">
                  <item.icon className="w-8 h-8 text-brand-navy" />
                </div>
                <h4 className="font-bold text-brand-navy uppercase text-sm tracking-widest mb-4">{item.title}</h4>
                <p className="text-sm text-brand-slate leading-relaxed">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto space-y-6 text-center">
          <p className="text-lg font-semibold text-brand-navy">
            O efeito disso não é visível de imediato.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <Card className="rounded-none border-2 border-green-300 shadow-lg bg-gradient-to-br from-green-50 to-white hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-4 h-4 bg-green-500 rounded-full mr-3"></div>
                  <h4 className="font-bold text-green-800 text-xl">Operação aparente</h4>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-white rounded-sm border-l-4 border-green-500">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-brand-navy font-medium">Indicadores ativos</span>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-white rounded-sm border-l-4 border-green-500">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-brand-navy font-medium">Reuniões acontecendo</span>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-white rounded-sm border-l-4 border-green-500">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-brand-navy font-medium">Processos funcionando</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="rounded-none border-2 border-red-300 shadow-lg bg-gradient-to-br from-red-50 to-white hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-4 h-4 bg-red-500 rounded-full mr-3"></div>
                  <h4 className="font-bold text-red-800 text-xl">Realidade invisível</h4>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-white rounded-sm border-l-4 border-red-500">
                    <X className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-brand-navy font-medium">Problemas não reportados</span>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-white rounded-sm border-l-4 border-red-500">
                    <X className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-brand-navy font-medium">Falhas acumuladas</span>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-white rounded-sm border-l-4 border-red-500">
                    <X className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-brand-navy font-medium">Riscos não comunicados</span>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-white rounded-sm border-l-4 border-red-500">
                    <X className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-brand-navy font-medium">Baixa contribuição do time</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="bg-brand-navy text-white p-8 rounded-none mt-12">
            <p className="text-lg leading-relaxed text-center">
              Quando problemas, falhas e informações deixam de circular, a operação perde capacidade de agir de forma preventiva. E isso também impacta a forma como riscos aparecem dentro da operação.
            </p>
          </div>
        </div>
      </Section>

      {/* BLOCO 5: A RESPOSTA INSTINTIVA */}
      <Section className="bg-white text-center pt-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xs font-bold uppercase tracking-[2px] text-brand-orange mb-4">O Erro Comum</h2>
          <h3 className="text-4xl font-bold text-brand-navy mb-8">A resposta instintiva: criar mais processo.</h3>
          
          <ViciousCycleDiagram />
          
          <div className="bg-brand-navy text-white p-6 rounded-none my-8">
            <p className="text-xl leading-relaxed">
              Mas quando o problema é o silêncio, mais estrutura não resolve. <span className="font-bold">Apenas organiza melhor o que já aparece.</span>
            </p>
          </div>
          
          <p className="mt-6 text-brand-orange font-bold text-lg">E o que não aparece continua travando a operação.</p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mt-12">
            <Card className="rounded-none border-2 border-gray-300 shadow-lg bg-gray-50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 w-full md:w-[280px]">
              <CardContent className="p-8 text-center">
                <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Layers className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold text-brand-navy text-xl mb-3">Mais Controle</h4>
                <p className="text-brand-slate text-sm">Organiza o que aparece</p>
              </CardContent>
            </Card>
            
            <div className="flex-shrink-0">
              <ArrowDown className="w-16 h-16 text-brand-orange animate-pulse md:hidden" />
              <ArrowRight className="w-16 h-16 text-brand-orange animate-pulse hidden md:block" />
            </div>
            
            <Card className="rounded-none border-2 border-brand-orange shadow-lg bg-gradient-to-br from-brand-orange/5 to-brand-orange/10 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 w-full md:w-[280px]">
              <CardContent className="p-8 text-center">
                <div className="w-12 h-12 bg-brand-orange rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold text-brand-navy text-xl mb-3">Segurança Psicológica</h4>
                <p className="text-brand-slate text-sm">Revela o que estava invisível</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </Section>

      {/* BLOCO 6: A VIRADA DE CHAVE */}
      <Section dark={true}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xs font-bold uppercase tracking-[2px] text-brand-orange mb-4">A Virada de Chave</h2>
          <h3 className="text-4xl font-bold mb-8 leading-tight">O que faz a operação voltar a enxergar</h3>
          <div className="space-y-6 opacity-80 leading-relaxed">
            <p className="text-lg">
              A mudança começa quando as pessoas se sentem seguras para contribuir de verdade. Para que o problema seja exposto antes de explodir.
            </p>
          </div>
          
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-8 left-0 right-0 h-0.5 bg-brand-orange/30 hidden md:block" style={{width: 'calc(100% - 4rem)', left: '2rem'}}></div>
            
            <div className="flex flex-wrap justify-center items-center gap-8 mt-12 relative z-10">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-brand-navy rounded-full flex items-center justify-center mb-3 border-2 border-brand-orange">
                  <UserCheck className="w-8 h-8 text-brand-orange" />
                </div>
                <span className="text-xs text-white text-center font-medium">Segurança para falar</span>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-brand-navy rounded-full flex items-center justify-center mb-3 border-2 border-brand-orange">
                  <Zap className="w-8 h-8 text-brand-orange" />
                </div>
                <span className="text-xs text-white text-center font-medium">Informação circulando</span>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-brand-navy rounded-full flex items-center justify-center mb-3 border-2 border-brand-orange">
                  <Search className="w-8 h-8 text-brand-orange" />
                </div>
                <span className="text-xs text-white text-center font-medium">Clareza operacional</span>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-brand-navy rounded-full flex items-center justify-center mb-3 border-2 border-brand-orange">
                  <ShieldCheck className="w-8 h-8 text-brand-orange" />
                </div>
                <span className="text-xs text-white text-center font-medium">Ação preventiva</span>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-brand-navy rounded-full flex items-center justify-center mb-3 border-2 border-brand-orange">
                  <Activity className="w-8 h-8 text-brand-orange" />
                </div>
                <span className="text-xs text-white text-center font-medium">Evolução consistente</span>
              </div>
            </div>
          </div>
          
          <div className="mt-12 p-8 border border-white/20 bg-white/10 rounded-none">
            <p className="text-white leading-relaxed text-center">
              A partir daí, a operação passa a transformar contribuição humana em clareza operacional, melhoria contínua e evolução consistente.
            </p>
          </div>
          
          <p className="text-2xl font-bold text-brand-orange text-center mt-8">
            Esse é um dos fundamentos de Liderança para Engajamento e Excelência Organizacional.
          </p>
        </div>
      </Section>

      {/* BLOCO 6.5: QUANDO O SILÊNCIO TAMBÉM VIRA RISCO */}
      <Section className="bg-brand-light border-y border-brand-border">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start mb-12">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[2px] text-brand-orange mb-4">Contexto Regulatório</h2>
              <h3 className="text-4xl font-bold text-brand-navy mb-8 leading-tight">Quando o silêncio também vira risco</h3>
              <div className="space-y-6 text-brand-slate leading-relaxed">
                <p>
                  A atualização da NR-1 ampliou a atenção às condições de trabalho na gestão de riscos ocupacionais, incluindo expressamente os fatores de risco psicossociais relacionados ao trabalho.
                </p>
                <p>
                  Algumas dessas condições podem não ser identificadas quando as pessoas não se sentem seguras para relatar dificuldades, conflitos ou situações que afetam seu trabalho.
                </p>
              </div>
            </div>
            
            <div className="mt-20">
              <h4 className="text-lg font-bold text-brand-navy mb-6">Quando existe silêncio operacional:</h4>
              <Card className="rounded-none border-2 border-red-200 shadow-lg bg-gradient-to-br from-red-50 to-white hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="space-y-5">
                    <div className="flex items-start gap-4 p-3 bg-white rounded-sm border-l-4 border-red-500">
                      <X className="w-6 h-6 text-red-600 mt-0.5 flex-shrink-0" />
                      <p className="text-brand-navy font-medium">Problemas deixam de circular;</p>
                    </div>
                    <div className="flex items-start gap-4 p-3 bg-white rounded-sm border-l-4 border-red-500">
                      <X className="w-6 h-6 text-red-600 mt-0.5 flex-shrink-0" />
                      <p className="text-brand-navy font-medium">Falhas não são reportadas;</p>
                    </div>
                    <div className="flex items-start gap-4 p-3 bg-white rounded-sm border-l-4 border-red-500">
                      <X className="w-6 h-6 text-red-600 mt-0.5 flex-shrink-0" />
                      <p className="text-brand-navy font-medium">Riscos podem permanecer invisíveis;</p>
                    </div>
                    <div className="flex items-start gap-4 p-3 bg-white rounded-sm border-l-4 border-red-500">
                      <X className="w-6 h-6 text-red-600 mt-0.5 flex-shrink-0" />
                      <p className="text-brand-navy font-medium">A operação perde capacidade preventiva.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
          
          <div className="text-center mb-8">
            <p className="text-lg text-brand-slate leading-relaxed max-w-4xl mx-auto">
              Por isso, criar ambientes onde as pessoas se sintam seguras para falar pode contribuir para a identificação dessas condições e para a prevenção de riscos.
            </p>
          </div>
          
          <Card className="rounded-none border-2 border-brand-orange shadow-lg bg-gradient-to-br from-brand-orange/5 to-brand-orange/10 max-w-4xl mx-auto">
            <CardContent className="p-10">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-brand-orange rounded-full flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-brand-navy mb-4">Alinhamento entre excelência e gestão de riscos</h4>
                  <p className="text-brand-slate leading-relaxed text-lg italic">
                    Riscos invisíveis não são tratados apenas com controle. É preciso criar condições para que a realidade apareça.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <p className="text-center text-xl font-bold text-brand-orange mt-8">
            A metodologia pode apoiar esse processo, sem substituir as avaliações e medidas exigidas pela NR-1.
          </p>
        </div>
      </Section>

      {/* BLOCO 7: APRESENTAÇÃO DO PROGRAMA */}
      <Section id="programa" className="bg-white border-b border-brand-border">
        <div className="text-center mb-20">
          <h2 className="text-xs font-bold uppercase tracking-[2px] text-brand-orange mb-4">A Solução Estruturada</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-brand-navy mb-6">Como essa metodologia se aplica na operação</h3>
          <p className="text-xl text-brand-slate max-w-2xl mx-auto">
            A Metodologia PEDRO SOARES foi desenvolvida para integrar as condições de participação das pessoas, a melhoria dos processos e o uso de informações na tomada de decisão.
          </p>
          <p className="mt-5 text-lg text-brand-slate max-w-3xl mx-auto">O objetivo é ampliar a circulação de informações críticas, estimular a contribuição humana consistente e transformar essa contribuição em oportunidades de melhoria operacional mensurável.</p>
          <p className="mt-8 font-semibold">Essa integração acontece por meio de três pilares:</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          <article className="border-t-4 border-brand-orange bg-brand-light p-7">
            <h4 className="text-xl font-bold mb-4">Excelência Operacional</h4>
            <p className="text-brand-slate">Melhorar processos, identificar desperdícios e fortalecer a qualidade e a eficiência das entregas.</p>
          </article>
          <article className="border-t-4 border-brand-orange bg-brand-light p-7">
            <h4 className="text-xl font-bold mb-4">Engajamento Humano</h4>
            <p className="text-brand-slate">Criar condições para que as pessoas participem, colaborem, desenvolvam competências e contribuam com melhorias.</p>
          </article>
          <article className="border-t-4 border-brand-orange bg-brand-light p-7">
            <h4 className="text-xl font-bold mb-4">Governança orientada por Dados e Inteligência Artificial</h4>
            <p className="text-brand-slate">Transformar informações em decisões, acompanhar resultados e apoiar a melhoria contínua com o uso responsável da IA.</p>
          </article>
        </div>
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-lg">Os três pilares se conectam por meio de onze princípios que orientam a liderança, a gestão e a execução no dia a dia das organizações.</p>
            <div className="space-y-4 mt-8 pt-6 border-t border-brand-border">
              <p className="text-lg font-medium text-brand-navy">
                Não como ação isolada.
              </p>
              <p className="text-lg font-medium text-brand-orange">
                Mas como estrutura contínua de evolução operacional.
              </p>
            </div>
          </div>
          <Card className="rounded-none border-2 border-brand-orange shadow-lg bg-brand-navy">
            <CardContent className="p-10">
              <div className="flex items-start gap-4">
                <div className="w-2 h-full bg-brand-orange rounded-full flex-shrink-0"></div>
                <p className="text-base text-white leading-relaxed font-medium">
                  Desenvolvida para líderes, gestores, profissionais de RH, melhoria contínua e todos que atuam em operações que precisam evoluir com mais consistência.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section id="formas-de-aplicacao" className="bg-brand-light">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs uppercase font-bold tracking-widest text-brand-orange">Formas de aplicação</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold my-6">Diferentes caminhos para avançar com a metodologia</h3>
          <p className="text-lg text-brand-slate">Seja para desenvolver suas competências profissionais ou promover mudanças dentro da sua organização, conheça as possibilidades de avançar com a Metodologia PEDRO SOARES.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          <article className="flex flex-col bg-white border-t-4 border-brand-orange p-6 lg:p-10 shadow-lg">
            <p className="text-xs font-bold tracking-widest text-orange-800">DESENVOLVIMENTO PROFISSIONAL</p>
            <h4 className="text-3xl font-bold my-5">E-book executivo</h4>
            <strong className="mb-4">Liderança para Engajamento e Excelência Organizacional — A Metodologia PEDRO SOARES</strong>
            <p>Conheça os fundamentos, os três pilares e os onze princípios da metodologia, com orientações práticas para reconhecer oportunidades de melhoria no seu contexto profissional.</p>
            <ul className="my-8 space-y-3">
              <li className="flex gap-3"><CheckCircle2 className="size-5 shrink-0 text-brand-orange" />Leitura autônoma</li>
              <li className="flex gap-3"><CheckCircle2 className="size-5 shrink-0 text-brand-orange" />Conceitos e exemplos práticos</li>
              <li className="flex gap-3"><CheckCircle2 className="size-5 shrink-0 text-brand-orange" />Material de consulta permanente</li>
            </ul>
            <p className="mt-auto mb-5">E-book digital — 1ª edição, 2026.{available && <strong className="block">Investimento: {price}</strong>}</p>
            {available ? <a className="p-4 text-center bg-brand-orange text-brand-navy font-bold" href={checkout}>Adquirir e-book</a>
              : <><p className="mb-2 text-sm text-brand-slate">Venda em breve</p><button disabled className="p-4 bg-slate-200 font-bold">Adquirir e-book</button></>}
          </article>
          <article className="flex flex-col bg-brand-navy text-white border-t-4 border-brand-orange p-6 lg:p-10 shadow-lg">
            <p className="text-xs font-bold tracking-widest text-brand-orange">DESENVOLVIMENTO ORGANIZACIONAL</p>
            <h4 className="text-3xl font-bold my-5">Consultoria personalizada</h4>
            <p>Conte com o suporte da PS Consulting para avaliar oportunidades e estruturar a aplicação da metodologia de acordo com os desafios, objetivos e necessidades da sua organização.</p>
            <ul className="my-8 space-y-3">
              <li className="flex gap-3"><CheckCircle2 className="size-5 shrink-0 text-brand-orange" />Avaliação do contexto organizacional</li>
              <li className="flex gap-3"><CheckCircle2 className="size-5 shrink-0 text-brand-orange" />Planejamento personalizado</li>
              <li className="flex gap-3"><CheckCircle2 className="size-5 shrink-0 text-brand-orange" />Apoio à implementação</li>
            </ul>
            <button className="mt-auto p-4 bg-brand-orange text-brand-navy font-bold cursor-pointer" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>Conversar com a equipe</button>
          </article>
        </div>
        <dialog ref={dialog} aria-labelledby="titulo-contato" className="m-auto w-[96%] max-w-lg max-h-[90dvh] overflow-y-auto p-6 md:p-10 backdrop:bg-black/60" onClose={() => { if (status === 'sent') setStatus('idle'); }}>
          <button className="float-right p-2 cursor-pointer text-sm" onClick={() => dialog.current?.close()}>Fechar ×</button>
          <h3 id="titulo-contato" className="text-2xl font-bold mb-5">Consultoria</h3>
          {status === 'sent' ? <p role="status">Recebemos seu pedido de contato sobre consultoria.</p> : <>
          <p className="mb-6">Preencha o formulário e nossa equipe entrará em contato para entender sua realidade e conversar sobre as possibilidades de aplicação da metodologia.</p>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="nome" className="text-[10px] font-bold uppercase tracking-widest">Nome Completo</Label>
                <Input id="nome" maxLength={200} autoComplete="name" placeholder="Ex: Roberto Silva" required value={formData.nome} onChange={(e) => setFormData({...formData, nome: e.target.value})} className="rounded-none border-brand-border h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest">Email</Label>
                <Input id="email" maxLength={254} autoComplete="email" type="email" placeholder="roberto@empresa.com.br" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="rounded-none border-brand-border h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="telefone" className="text-[10px] font-bold uppercase tracking-widest">Telefone</Label>
                <Input id="telefone" maxLength={40} autoComplete="tel" type="tel" placeholder="(11) 99999-9999" required value={formData.telefone} onChange={(e) => setFormData({...formData, telefone: e.target.value})} className="rounded-none border-brand-border h-12" />
              </div>
              <div className="flex flex-wrap gap-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input required type="radio" name="tipo" value="empresa" checked={formData.tipo === 'empresa'} onChange={() => setFormData({...formData, tipo: 'empresa'})} className="w-4 h-4 accent-brand-orange" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-navy">Empresa</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="radio" name="tipo" value="profissional" checked={formData.tipo === 'profissional'} onChange={() => setFormData({...formData, tipo: 'profissional'})} className="w-4 h-4 accent-brand-orange" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-navy">Profissional</span>
                </label>
              </div>
              <Button disabled={status === 'sending'} type="submit" className="w-full bg-brand-navy hover:bg-brand-navy/90 text-white py-8 text-xs font-bold uppercase tracking-widest rounded-none mt-4">
                {status === 'sending' ? 'Enviando…' : 'Enviar'}
              </Button>
              <p className="text-xs text-brand-slate text-center mt-4 italic">
                Suas informações serão usadas apenas para contato relacionado à metodologia.
              </p>
            </form>
          {status === 'invalid' && <p role="alert">Confira o nome e informe um telefone com pelo menos oito dígitos.</p>}
          {status === 'error' && <p role="alert" className="text-red-800">Não foi possível confirmar o envio. Tente novamente.</p>}
          </>}
        </dialog>
      </Section>

      {/* FOOTER */}
      <footer className="bg-brand-navy text-white py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <Logo className="w-12 h-12 flex-shrink-0" src="/logo-2.png" />
            <p className="text-xs text-white/80 leading-relaxed">
              Transformando o silêncio organizacional em contribuição humana e excelência operacional.
            </p>
          </div>
          <div className="text-left md:text-right">
            <p className="text-[10px] text-white/60">© 2026. Todos os direitos reservados.</p>
            <p className="text-[10px] text-white/60 mt-2">Desenvolvido para líderes que buscam a excelência real.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
