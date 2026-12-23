import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, CheckCircle2, ArrowRight, BookOpen, Settings, Rocket } from 'lucide-react';

const Logo = ({ className = "w-8 h-8", src = "/logo-1.png" }: { className?: string; src?: string }) => (
  <img src={src} alt="Logo" className={className} />
);

export default function ThankYouPage() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 400);
          return 100;
        }
        return prev + 2;
      });
    }, 80);
    return () => clearInterval(interval);
  }, []);

  const caminhos = [
    {
      icon: BookOpen,
      title: 'Aprofundar o entendimento do tema',
      color: 'bg-blue-500',
    },
    {
      icon: Settings,
      title: 'Estruturar a aplicação na prática',
      color: 'bg-brand-orange',
    },
    {
      icon: Rocket,
      title: 'Atuar diretamente na operação para gerar resultado',
      color: 'bg-green-600',
    },
  ];

  return (
    <div className="min-h-screen font-sans selection:bg-brand-orange selection:text-white flex flex-col">
      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-brand-border z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <a href="/"><Logo className="w-10 h-10" /></a>
          </div>
          <div className="w-10 hidden md:block"></div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="flex-1 pt-32 pb-24 px-6 md:px-12 lg:px-24 bg-brand-light">
        <div className="max-w-2xl mx-auto">
          {/* Top section - always visible */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <CheckCircle2 className="w-16 h-16 text-brand-orange mx-auto mb-6" />
            <h1 className="text-4xl font-bold text-brand-navy mb-4">Recebemos suas respostas.</h1>
            <p className="text-brand-slate text-sm leading-relaxed">
              Agora vamos analisar seu contexto para indicar o caminho mais adequado para você avançar.
            </p>
          </motion.div>

          {/* Loading state */}
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12"
              >
                <Loader2 className="w-10 h-10 text-brand-orange mx-auto mb-6 animate-spin" />
                <div className="w-full max-w-sm mx-auto bg-brand-border h-2 overflow-hidden mb-4">
                  <motion.div
                    className="h-full bg-brand-orange"
                    style={{ width: `${progress}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-brand-slate">
                  Processando suas informações...
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                {/* Caminhos */}
                <div className="bg-white border border-brand-border p-8 md:p-12 mb-8">
                  <h2 className="text-lg font-bold text-brand-navy mb-6">
                    Com base no que você trouxe, existem três caminhos possíveis:
                  </h2>

                  <div className="space-y-4 mb-8">
                    {caminhos.map((caminho, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: i * 0.2 }}
                        className="flex items-center gap-4 p-4 border border-brand-border hover:border-brand-orange/50 transition-colors"
                      >
                        <div className={`p-3 ${caminho.color} flex-shrink-0`}>
                          <caminho.icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-sm font-medium text-brand-navy">{caminho.title}</span>
                      </motion.div>
                    ))}
                  </div>

                  <p className="text-sm text-brand-navy font-medium mb-6">
                    O próximo passo depende do momento em que você está hoje.
                  </p>

                  <div className="border-t border-brand-border pt-6 space-y-4">
                    <p className="text-sm text-brand-slate leading-relaxed">
                      Em breve, você receberá o direcionamento mais adequado pelo contato informado.
                    </p>
                    <p className="text-sm text-brand-slate leading-relaxed">
                      Enquanto isso, acompanhe os próximos conteúdos para aprofundar sua visão sobre o tema.
                    </p>
                  </div>
                </div>

                {/* Novo quadro de contato */}
                <div className="bg-gradient-to-br from-brand-orange/5 to-brand-orange/10 border-2 border-brand-orange p-8 md:p-10 mb-8">
                  <p className="text-sm text-brand-navy leading-relaxed mb-6 text-center">
                    Caso exista interesse em avançar nesse tema agora, entre em contato com nossa equipe pelo botão abaixo.
                  </p>
                  <div className="text-center">
                    <a
                      href="https://wa.me/5531971288223?text=Olá!%20Acabei%20de%20preencher%20o%20formulário%20e%20gostaria%20de%20saber%20mais%20sobre%20como%20avançar%20no%20tema%20de%20Segurança%20Psicológica."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-brand-orange text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-brand-navy transition-colors duration-300"
                    >
                      Quero saber mais, agora
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* CTA voltar */}
                <div className="text-center">
                  <a
                    href="/"
                    className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-brand-navy hover:text-brand-orange transition-colors"
                  >
                    Voltar à página principal
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-brand-navy text-white py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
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
