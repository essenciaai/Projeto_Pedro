import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import QuizForm from './QuizForm';
import type { LeadContact } from '../lib/lead-contact';

const Logo = ({ className = "w-8 h-8", src = "/logo-1.png" }: { className?: string; src?: string }) => (
  <img src={src} alt="Logo" className={className} />
);

export default function FormPage({ initialContact }: { initialContact?: LeadContact } = {}) {
  const [formData, setFormData] = useState(initialContact ?? { nome: '', email: '', telefone: '', tipo: '' });
  const [showQuiz, setShowQuiz] = useState(Boolean(initialContact));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.tipo) {
      alert('Por favor, selecione Empresa ou Profissional.');
      return;
    }
    setShowQuiz(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-sans selection:bg-brand-orange selection:text-white flex flex-col">
      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-brand-border z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <a href="/"><Logo className="w-10 h-10" /></a>
          </div>
          <div className="hidden md:flex gap-8 text-[11px] font-bold uppercase tracking-widest text-brand-slate">
            <a href="/" className="hover:text-brand-orange transition-colors">Voltar à página principal</a>
          </div>
          <div className="w-10 hidden md:block"></div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="flex-1 pt-32 pb-24 px-6 md:px-12 lg:px-24 bg-brand-light">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-xs font-bold uppercase tracking-[2px] text-brand-orange mb-4">Formulário de Pesquisa</h2>
            <h1 className="text-4xl font-bold text-brand-navy mb-4">Liderança para Engajamento e Excelência Organizacional</h1>
            <p className="text-brand-slate text-sm leading-relaxed mb-2">
              Este formulário foi estruturado para entender o seu contexto e indicar o caminho mais adequado para avançar com a metodologia.
            </p>
            <p className="text-brand-slate text-xs font-medium italic">
              Leva menos de 2 minutos.
            </p>
          </div>

          <Card className="rounded-none border-brand-border shadow-2xl p-8 md:p-12">
            {!showQuiz ? (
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
                <div className="grid grid-cols-2 gap-4">
                  <label className={`flex items-center gap-3 cursor-pointer border p-4 h-12 transition-colors ${formData.tipo === 'empresa' ? 'border-brand-orange bg-brand-orange/5' : 'border-brand-border hover:border-brand-orange'}`}>
                    <input type="radio" name="tipo" value="empresa" checked={formData.tipo === 'empresa'} onChange={() => setFormData({...formData, tipo: 'empresa'})} className="w-4 h-4 accent-brand-orange" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-navy">Empresa</span>
                  </label>
                  <label className={`flex items-center gap-3 cursor-pointer border p-4 h-12 transition-colors ${formData.tipo === 'profissional' ? 'border-brand-orange bg-brand-orange/5' : 'border-brand-border hover:border-brand-orange'}`}>
                    <input type="radio" name="tipo" value="profissional" checked={formData.tipo === 'profissional'} onChange={() => setFormData({...formData, tipo: 'profissional'})} className="w-4 h-4 accent-brand-orange" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-navy">Profissional</span>
                  </label>
                </div>
                <Button type="submit" className="w-full bg-brand-navy hover:bg-brand-navy/90 text-white py-8 text-xs font-bold uppercase tracking-widest rounded-none mt-4">
                  Começar Questionário
                </Button>
              </form>
            ) : (
              <QuizForm formData={formData} onBack={() => setShowQuiz(false)} />
            )}
          </Card>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-brand-navy text-white py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 items-start">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Logo className="w-12 h-12" src="/logo-2.png" />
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
            <p className="text-[10px] opacity-40">© 2026. Todos os direitos reservados.</p>
            <p className="text-[10px] opacity-40 mt-2">Desenvolvido para líderes que buscam a excelência real.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
