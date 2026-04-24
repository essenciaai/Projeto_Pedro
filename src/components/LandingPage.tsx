import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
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
  Hexagon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';

const Logo = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="logoBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#00adef" />
        <stop offset="100%" stopColor="#005c9e" />
      </linearGradient>
      <linearGradient id="logoOrangeGrad" x1="100%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="#f37021" />
        <stop offset="100%" stopColor="#c14b05" />
      </linearGradient>
    </defs>
    {/* Blue Path - Upper Interlock */}
    <path 
      d="M15 35 L50 15 L85 35 L85 44 L50 24 L26 39 L26 56 L15 50 Z" 
      fill="url(#logoBlueGrad)"
    />
    {/* Orange Path - Lower Interlock */}
    <path 
      d="M85 65 L50 85 L15 65 L15 56 L50 76 L74 61 L74 44 L85 50 Z" 
      fill="url(#logoOrangeGrad)"
    />
  </svg>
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
    <div className="relative w-full max-w-md mx-auto aspect-square flex items-center justify-center my-12">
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
          <path id="path1" d={describeTextPath(200, 200, 145, -40, 40)} />
          <path id="path2" d={describeTextPath(200, 200, 145, 80, 160)} />
          <path id="path3" d={describeTextPath(200, 200, 145, 200, 280)} />
        </defs>

        <g>
          {/* Segment 1: Mais Indicadores (Blue) */}
          <path d={describeArc(200, 200, 110, 180, -60, 60)} fill="#3B82F6" filter="url(#shadow-vicious)" />
          <text className="fill-white text-[13px] font-bold uppercase tracking-widest">
            <textPath href="#path1" startOffset="50%" textAnchor="middle">Mais Indicadores</textPath>
          </text>

          {/* Segment 2: Mais Reuniões (Red) */}
          <path d={describeArc(200, 200, 110, 180, 60, 180)} fill="#EF4444" filter="url(#shadow-vicious)" />
          <text className="fill-white text-[13px] font-bold uppercase tracking-widest">
            <textPath href="#path2" startOffset="50%" textAnchor="middle">Mais Reuniões</textPath>
          </text>

          {/* Segment 3: Mais Treinamento (Grey) */}
          <path d={describeArc(200, 200, 110, 180, 180, 300)} fill="#6B7280" filter="url(#shadow-vicious)" />
          <text className="fill-white text-[13px] font-bold uppercase tracking-widest">
            <textPath href="#path3" startOffset="50%" textAnchor="middle">Mais Treinamento</textPath>
          </text>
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

export default function LandingPage() {
  const [formData, setFormData] = useState({ nome: '', email: '', empresa: '', cargo: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen font-sans selection:bg-brand-orange selection:text-white">
      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-brand-border z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Logo className="w-10 h-10" />
          </div>
          <div className="hidden md:flex gap-8 text-[11px] font-bold uppercase tracking-widest text-brand-slate">
            <a href="#problema" className="hover:text-brand-orange transition-colors">O Problema</a>
            <a href="#impacto" className="hover:text-brand-orange transition-colors">Impacto</a>
            <a href="#programa" className="hover:text-brand-orange transition-colors">O Programa</a>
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
            <div className="inline-block px-3 py-1 bg-brand-navy/5 text-brand-navy text-[10px] font-bold uppercase tracking-[2px] mb-6 rounded-sm">
              Executive Training Program
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-brand-navy leading-[1.05] mb-8 tracking-tight">
              O que trava a operação não está no que se mede. <span className="text-brand-orange">Está no que ninguém fala.</span>
            </h1>
            <p className="text-xl text-brand-slate leading-relaxed mb-6 mx-auto max-w-2xl">
              Quando as pessoas não falam, a operação perde acesso à sua própria realidade. E a melhoria contínua acontece abaixo do potencial.
            </p>
            <p className="text-lg text-brand-slate leading-relaxed mb-10 mx-auto max-w-2xl">
              Existe uma estrutura para mudar isso — criando as condições para que as pessoas contribuam de verdade dentro da operação.
            </p>
            <div className="flex justify-center gap-4">
              <Button 
                size="lg" 
                className="bg-brand-orange hover:bg-brand-orange/90 text-white px-8 py-7 text-sm font-bold uppercase tracking-widest rounded-none"
                onClick={() => document.getElementById('capture')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Quero entender como isso funciona na prática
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
              <Card className="rounded-none border-brand-border shadow-sm hover:shadow-md transition-shadow min-h-[300px]">
                <CardContent className="p-10">
                  <EyeOff className="w-10 h-10 text-brand-orange mb-6" />
                  <h4 className="font-bold text-brand-navy mb-4 uppercase text-sm tracking-widest">Ocultação</h4>
                  <p className="text-sm text-brand-slate leading-relaxed">Problemas que todos veem, mas ninguém reporta por medo ou apatia.</p>
                </CardContent>
              </Card>
              <Card className="rounded-none border-brand-border shadow-sm hover:shadow-md transition-shadow min-h-[300px] mt-0 sm:mt-12">
                <CardContent className="p-10">
                  <BarChart3 className="w-10 h-10 text-brand-orange mb-6" />
                  <h4 className="font-bold text-brand-navy mb-4 uppercase text-sm tracking-widest">Sub-performance</h4>
                  <p className="text-sm text-brand-slate leading-relaxed">Times operando no mínimo necessário, sem contribuir com melhorias.</p>
                </CardContent>
              </Card>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-xs font-bold uppercase tracking-[2px] text-brand-orange mb-4">O Diagnóstico</h2>
            <h3 className="text-4xl font-bold text-brand-navy mb-8 leading-tight">
              Não é falta de método. É falta de acesso à realidade.
            </h3>
            <div className="space-y-6 text-brand-slate leading-relaxed">
              <p>
                Processos existem. Treinamentos acontecem. Indicadores são acompanhados. Mas o que limita a operação está no que não aparece.
              </p>
              <p>
                No problema que ninguém reporta, na falha que todo mundo viu mas ninguém registrou, na ideia que ficou na cabeça e nunca chegou a lugar nenhum.
              </p>
              <p className="text-xl font-bold text-brand-navy">
                Não por falta de capacidade. Não por falta de processo — por falta de segurança para falar.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* BLOCO 3: O QUE ACONTECE COM O TIME */}
      <Section id="impacto" className="bg-white">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold uppercase tracking-[2px] text-brand-orange mb-4">Impacto Organizacional</h2>
          <h3 className="text-4xl font-bold text-brand-navy mb-6">O que acontece com o time</h3>
          <p className="text-xl text-brand-slate max-w-2xl mx-auto">
            Sem segurança, o comportamento muda. As pessoas passam a operar no mínimo necessário.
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

        <div className="max-w-3xl mx-auto p-10 bg-brand-navy text-white text-center relative overflow-hidden">
          <p className="text-lg mb-8 opacity-90">E isso tem um custo direto na operação.</p>
          <div className="grid grid-cols-2 gap-12 relative z-10">
            <div className="border-r border-white/10 pr-6">
              <p className="text-[10px] uppercase tracking-widest text-brand-orange mb-2">Execução</p>
              <p className="text-3xl font-bold">Mantém.</p>
            </div>
            <div className="pl-6">
              <p className="text-[10px] uppercase tracking-widest text-brand-orange mb-2">Contribuição</p>
              <p className="text-3xl font-bold">Melhora.</p>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        </div>
      </Section>

      {/* BLOCO 4: O QUE VOCÊ NÃO VÊ */}
      <Section className="bg-brand-light border-y border-brand-border">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <IcebergDiagram />
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[2px] text-brand-orange mb-4">O Efeito Silencioso</h2>
            <h3 className="text-4xl font-bold text-brand-navy mb-8 leading-tight">O que você não vê</h3>
            <div className="space-y-6 text-brand-slate leading-relaxed">
              <p>
                O efeito disso não é visível de imediato. A operação continua funcionando. Os indicadores se movem. As reuniões acontecem.
              </p>
              <p>
                Mas os problemas que aparecem são os que já explodiram. Os outros continuam invisíveis. E você sente isso na operação, algo que não aparece nos números, mas está lá.
              </p>
              <p className="text-brand-navy font-medium italic">
                A empresa evolui. Mas abaixo do potencial. Porque as decisões são tomadas com base incompleta — parte da realidade nunca chegou à superfície.
              </p>
              <p className="text-brand-orange font-bold">
                E a distância entre o que é e o que poderia ser continua crescendo em silêncio.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* BLOCO 5: A RESPOSTA INSTINTIVA */}
      <Section className="bg-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xs font-bold uppercase tracking-[2px] text-brand-orange mb-4">O Erro Comum</h2>
          <h3 className="text-4xl font-bold text-brand-navy mb-8">A resposta instintiva: criar mais processo.</h3>
          
          <ViciousCycleDiagram />
          
          <p className="text-xl text-brand-slate leading-relaxed">
            Mas quando o problema é o silêncio, mais estrutura não resolve. <span className="text-brand-navy font-bold">Apenas organiza melhor o que já aparece.</span>
          </p>
          <p className="mt-6 text-brand-orange font-bold text-lg">O silêncio continua, e com ele, o gargalo.</p>
        </div>
      </Section>

      {/* BLOCO 6: A VIRADA DE CHAVE */}
      <Section dark={true}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xs font-bold uppercase tracking-[2px] text-brand-orange mb-4">A Virada de Chave</h2>
          <h3 className="text-4xl font-bold mb-8 leading-tight">Melhoria contínua real não começa no processo.</h3>
          <div className="space-y-6 opacity-80 leading-relaxed">
            <p>
              Começa antes, quando existe segurança para que as pessoas contribuam de verdade.
            </p>
            <p>
              Para que o problema seja exposto antes de explodir, a falha seja reportada antes de se repetir, a ideia chegue a quem pode transformá-la em resultado.
            </p>
            <p className="text-2xl font-bold mt-8 text-white">Isso é segurança psicológica.</p>
          </div>
          <div className="mt-10 p-8 border border-white/10 bg-white/5">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center text-center">
              <span className="text-sm opacity-40 line-through">Não é pauta de RH</span>
              <ChevronRight className="w-4 h-4 text-brand-orange hidden sm:block" />
              <span className="text-sm font-bold text-brand-orange uppercase tracking-widest">É condição de performance</span>
            </div>
          </div>
        </div>
      </Section>

      {/* BLOCO 7: APRESENTAÇÃO DO PROGRAMA */}
      <Section id="programa" className="bg-white border-b border-brand-border">
        <div className="text-center mb-20">
          <h2 className="text-xs font-bold uppercase tracking-[2px] text-brand-orange mb-4">A Solução Estruturada</h2>
          <h3 className="text-5xl font-extrabold text-brand-navy mb-6">Liderança Executiva e Performance Organizacional</h3>
          <p className="text-xl text-brand-slate max-w-2xl mx-auto">
            Um método estruturado para conectar engajamento, operação e performance.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <h4 className="text-lg font-bold text-brand-navy uppercase tracking-widest border-b border-brand-border pb-4">Este programa foi desenvolvido para:</h4>
            <div className="space-y-6">
              {[
                { title: "Segurança Real", desc: "Criar ambientes com segurança psicológica real dentro da operação." },
                { title: "Contribuição Consistente", desc: "Estimular contribuição humana consistente." },
                { title: "Resultado Operacional", desc: "Transformar comportamento em resultado operacional mensurável." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1">
                    <CheckCircle2 className="w-5 h-5 text-brand-orange" />
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-navy text-sm uppercase tracking-wider mb-1">{item.title}</h5>
                    <p className="text-sm text-brand-slate leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-brand-light p-12 border border-brand-border relative">
            <Layers className="w-12 h-12 text-brand-orange mb-6" />
            <p className="text-xl font-bold text-brand-navy mb-6 leading-relaxed">
              "Não é treinamento motivacional. Não é ação isolada de RH. É uma estrutura de performance organizacional."
            </p>
          </div>
        </div>
      </Section>

      {/* CAPTURE FORM */}
      <Section id="capture" className="bg-brand-light">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[2px] text-brand-orange mb-4">Próximo Passo</h2>
            <h3 className="text-4xl font-bold text-brand-navy mb-6">Preencha o formulário e receba mais informações sobre o programa e suas formas de aplicação.</h3>
            <p className="text-brand-slate leading-relaxed mb-8 italic text-sm">
              *Desenvolvido para líderes, gestores, profissionais de RH, melhoria contínua e todos que atuam dentro de operações que precisam melhorar de verdade.
            </p>
          </div>
          
          <Card className="rounded-none border-brand-border shadow-2xl p-8 md:p-12">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="nome" className="text-[10px] font-bold uppercase tracking-widest">Nome Completo</Label>
                  <Input id="nome" placeholder="Ex: Roberto Silva" required className="rounded-none border-brand-border h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest">Email Corporativo</Label>
                  <Input id="email" type="email" placeholder="roberto@empresa.com.br" required className="rounded-none border-brand-border h-12" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="empresa" className="text-[10px] font-bold uppercase tracking-widest">Empresa</Label>
                    <Input id="empresa" placeholder="Sua Empresa" required className="rounded-none border-brand-border h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cargo" className="text-[10px] font-bold uppercase tracking-widest">Cargo</Label>
                    <Input id="cargo" placeholder="Seu Cargo" required className="rounded-none border-brand-border h-12" />
                  </div>
                </div>
                <Button type="submit" className="w-full bg-brand-navy hover:bg-brand-navy/90 text-white py-8 text-xs font-bold uppercase tracking-widest rounded-none mt-4">
                  Quero entender como aplicar
                </Button>
              </form>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <CheckCircle2 className="w-16 h-16 text-brand-orange mx-auto mb-6" />
                <h4 className="text-2xl font-bold text-brand-navy mb-4">Solicitação Recebida</h4>
                <p className="text-brand-slate text-sm leading-relaxed mb-8">
                  Após o envio, você receberá mais informações sobre o programa e suas possibilidades de aplicação.
                </p>
                <Button variant="outline" className="rounded-none uppercase text-[10px] font-bold tracking-widest" onClick={() => setIsSubmitted(false)}>
                  Voltar
                </Button>
              </motion.div>
            )}
          </Card>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="bg-brand-navy text-white py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 items-start">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Logo className="w-12 h-12" />
            </div>
            <p className="text-xs text-brand-slate leading-relaxed max-w-xs">
              Transformando o silêncio organizacional em contribuição humana e excelência operacional.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h5 className="text-[10px] font-bold uppercase tracking-widest text-brand-orange">Programa</h5>
              <ul className="text-[10px] space-y-2 opacity-60">
                <li><a href="#" className="hover:opacity-100">Metodologia</a></li>
                <li><a href="#" className="hover:opacity-100">Módulos</a></li>
                <li><a href="#" className="hover:opacity-100">Resultados</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="text-[10px] font-bold uppercase tracking-widest text-brand-orange">Legal</h5>
              <ul className="text-[10px] space-y-2 opacity-60">
                <li><a href="#" className="hover:opacity-100">Privacidade</a></li>
                <li><a href="#" className="hover:opacity-100">Termos</a></li>
              </ul>
            </div>
          </div>
          <div className="text-right md:text-left">
            <p className="text-[10px] opacity-40">© 2024. Todos os direitos reservados.</p>
            <p className="text-[10px] opacity-40 mt-2">Desenvolvido para líderes que buscam a excelência real.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
