import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { getSupabase } from '@/lib/supabase';
import { Lock, LogOut, Download, Search, Users, Building2, UserCheck, ChevronLeft, ChevronRight } from 'lucide-react';

const Logo = ({ className = "w-8 h-8", src = "/logo-1.png" }: { className?: string; src?: string }) => (
  <img src={src} alt="Logo" className={className} />
);

interface Resposta {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  tipo: string;
  q4_empresa_area: string;
  q5_cargo: string;
  q6_nivel_atuacao: string;
  q7_performar_mais: string;
  q8_problemas_gestao: string;
  q9_realidade_hoje: string;
  q10_praticas_estruturadas: string;
  q11_prioridade: string;
  q12_como_avancar: string;
  q13_frase_realidade: string;
  q14_chamou_atencao: string;
  q15_interesse_aplicar: string;
  q16_conversar: string;
  created_at: string;
}

const questionLabels: Record<string, string> = {
  q4_empresa_area: 'Empresa/Área',
  q5_cargo: 'Cargo',
  q6_nivel_atuacao: 'Nível de Atuação',
  q7_performar_mais: 'Poderia performar mais?',
  q8_problemas_gestao: 'Problemas chegam à gestão?',
  q9_realidade_hoje: 'Realidade atual',
  q10_praticas_estruturadas: 'Práticas estruturadas',
  q11_prioridade: 'Prioridade',
  q12_como_avancar: 'Como prefere avançar',
  q13_frase_realidade: 'Frase que representa',
  q14_chamou_atencao: 'O que chamou atenção',
  q15_interesse_aplicar: 'Interesse em aplicar',
  q16_conversar: 'Quer conversar?',
};

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(false);
    setSubmitting(true);
    try {
      const { data, error } = await getSupabase().auth.signInWithPassword({ email: email.trim(), password });
      if (error) throw error;
      if (data.user?.app_metadata?.lead_admin !== true) {
        await getSupabase().auth.signOut({ scope: 'local' });
        setError(true);
        return;
      }
      onLogin();
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-light flex items-center justify-center px-6">
      <Card className="rounded-none border-brand-border shadow-2xl p-12 w-full max-w-md">
        <div className="text-center mb-8">
          <Lock className="w-12 h-12 text-brand-navy mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-brand-navy mb-2">Dashboard</h2>
          <p className="text-xs text-brand-slate">Entre com sua conta administrativa</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="email"
            aria-label="E-mail"
            autoComplete="username"
            placeholder="E-mail"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-none border-brand-border h-12"
          />
          <Input
            type="password"
            aria-label="Senha"
            autoComplete="current-password"
            required
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`rounded-none border-brand-border h-12 ${error ? 'border-red-500' : ''}`}
          />
          {error && <p role="alert" className="text-red-500 text-xs">Não foi possível acessar com esta conta.</p>}
          <Button type="submit" disabled={submitting} className="w-full bg-brand-navy hover:bg-brand-navy/90 text-white py-6 text-xs font-bold uppercase tracking-widest rounded-none">
            Acessar
          </Button>
        </form>
      </Card>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: any; label: string; value: string | number; color: string }) {
  return (
    <Card className="rounded-none border-brand-border shadow-sm">
      <CardContent className="p-6 flex items-center gap-4">
        <div className={`p-3 ${color} rounded-none`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-brand-slate">{label}</p>
          <p className="text-2xl font-bold text-brand-navy">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function DetailModal({ resposta, onClose }: { resposta: Resposta; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-xl font-bold text-brand-navy">{resposta.nome}</h3>
            <p className="text-sm text-brand-slate">{resposta.email} • {resposta.telefone}</p>
            <span className={`inline-block mt-2 px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${resposta.tipo === 'empresa' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>
              {resposta.tipo}
            </span>
          </div>
          <button onClick={onClose} className="text-brand-slate hover:text-brand-navy text-2xl">&times;</button>
        </div>
        <div className="space-y-4">
          {Object.entries(questionLabels).map(([key, label]) => {
            const value = resposta[key as keyof Resposta];
            if (!value) return null;
            return (
              <div key={key} className="border-b border-brand-border pb-3">
                <p className="text-[10px] font-bold uppercase tracking-widest text-brand-orange mb-1">{label}</p>
                <p className="text-sm text-brand-navy">{value}</p>
              </div>
            );
          })}
        </div>
        <p className="text-[10px] text-brand-slate mt-6">
          Enviado em: {new Date(resposta.created_at).toLocaleString('pt-BR')}
        </p>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [dashboardError, setDashboardError] = useState('');
  const [respostas, setRespostas] = useState<Resposta[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTipo, setFilterTipo] = useState<string>('todos');
  const [selectedResposta, setSelectedResposta] = useState<Resposta | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [refreshCount, setRefreshCount] = useState(0);
  const perPage = 15;

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => getSupabase().auth.getUser()).then(({ data }) => {
      if (active) setIsAuthenticated(data.user?.app_metadata?.lead_admin === true);
    }).catch(() => {
      if (active) setIsAuthenticated(false);
    }).finally(() => {
      if (active) setCheckingSession(false);
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;
    const controller = new AbortController();
    setLoading(true);
    setDashboardError('');
    async function loadResponses() {
      try {
        const { data, error } = await getSupabase()
          .from('respostas')
          .select('*')
          .order('created_at', { ascending: false })
          .abortSignal(controller.signal);
        if (error) throw error;
        if (!controller.signal.aborted) setRespostas(data ?? []);
      } catch {
        if (!controller.signal.aborted) setDashboardError('Não foi possível carregar as respostas.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void loadResponses();
    return () => controller.abort();
  }, [isAuthenticated, refreshCount]);

  const handleLogout = async () => {
    try {
      const { error } = await getSupabase().auth.signOut({ scope: 'local' });
      if (error) throw error;
    } catch {
      setDashboardError('Não foi possível sair. Tente novamente.');
      return;
    }
    setIsAuthenticated(false);
    setRespostas([]);
    setSelectedResposta(null);
  };

  const exportCSV = () => {
    const headers = ['nome', 'email', 'telefone', 'tipo', ...Object.keys(questionLabels), 'created_at'];
    const csvRows = [
      headers.join(','),
      ...filtered.map((r) =>
        headers.map((h) => {
          const value = String(r[h as keyof Resposta] ?? '');
          const val = /^(?:\s*[=+@-]|[\t\r\n])/.test(value) ? `'${value}` : value;
          return `"${String(val).replace(/"/g, '""')}"`;
        }).join(',')
      ),
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `respostas_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (checkingSession) return <p role="status" className="p-8">Carregando…</p>;
  if (!isAuthenticated) return <LoginScreen onLogin={() => setIsAuthenticated(true)} />;

  const filtered = respostas.filter((r) => {
    const matchSearch = searchTerm === '' || 
      r.nome?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.q4_empresa_area?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchTipo = filterTipo === 'todos' || r.tipo === filterTipo;
    return matchSearch && matchTipo;
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  const totalEmpresas = respostas.filter((r) => r.tipo === 'empresa').length;
  const totalProfissionais = respostas.filter((r) => r.tipo === 'profissional').length;
  const totalEbook = respostas.filter((r) => r.q12_como_avancar === 'E-book').length;
  const totalCurso = respostas.filter((r) => r.q12_como_avancar === 'Curso em vídeo e material de apoio').length;
  const totalConsultoria = respostas.filter((r) => r.q12_como_avancar === 'Consultoria personalizada').length;

  return (
    <div className="min-h-screen font-sans bg-brand-light">
      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-brand-border z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <a href="/"><Logo className="w-10 h-10" /></a>
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-slate">Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <Button onClick={exportCSV} variant="outline" className="rounded-none text-[10px] font-bold uppercase tracking-widest h-9 px-4">
              <Download className="w-3 h-3 mr-2" />
              Exportar CSV
            </Button>
            <Button onClick={() => setRefreshCount((count) => count + 1)} variant="outline" className="rounded-none text-[10px] font-bold uppercase tracking-widest h-9 px-4">
              Atualizar
            </Button>
            <Button onClick={handleLogout} variant="outline" className="rounded-none text-[10px] font-bold uppercase tracking-widest h-9 px-4">
              <LogOut className="w-3 h-3 mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </nav>

      <main className="pt-28 pb-12 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          <StatCard icon={Users} label="Total de Respostas" value={respostas.length} color="bg-brand-navy" />
          <StatCard icon={Building2} label="Empresas" value={totalEmpresas} color="bg-blue-500" />
          <StatCard icon={UserCheck} label="Profissionais" value={totalProfissionais} color="bg-brand-orange" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <StatCard icon={UserCheck} label="E-book" value={totalEbook} color="bg-purple-600" />
          <StatCard icon={UserCheck} label="Curso em vídeo" value={totalCurso} color="bg-green-600" />
          <StatCard icon={UserCheck} label="Consultoria" value={totalConsultoria} color="bg-red-600" />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-slate" />
            <Input
              placeholder="Buscar por nome, email ou empresa..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="rounded-none border-brand-border h-10 pl-10"
            />
          </div>
          <div className="flex gap-2">
            {['todos', 'empresa', 'profissional'].map((t) => (
              <button
                key={t}
                onClick={() => { setFilterTipo(t); setCurrentPage(1); }}
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest border transition-colors ${
                  filterTipo === t
                    ? 'bg-brand-navy text-white border-brand-navy'
                    : 'bg-white text-brand-navy border-brand-border hover:border-brand-navy'
                }`}
              >
                {t === 'todos' ? 'Todos' : t === 'empresa' ? 'Empresas' : 'Profissionais'}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <Card className="rounded-none border-brand-border shadow-sm overflow-hidden">
          {dashboardError && <p role="alert" className="p-4 text-sm text-red-700">{dashboardError}</p>}
          {loading ? (
            <div className="p-12 text-center text-brand-slate text-sm">Carregando...</div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-brand-slate text-sm">Nenhuma resposta encontrada.</div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-brand-navy text-white">
                      <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-widest">#</th>
                      <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-widest">Nome</th>
                      <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-widest">Email</th>
                      <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-widest">Telefone</th>
                      <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-widest">Tipo</th>
                      <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-widest">Prioridade</th>
                      <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-widest">Como prefere avançar</th>
                      <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-widest">Data</th>
                      <th className="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-widest">Hora</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginated.map((r, i) => (
                      <tr
                        key={r.id}
                        onClick={() => setSelectedResposta(r)}
                        className="border-b border-brand-border hover:bg-brand-orange/5 cursor-pointer transition-colors"
                      >
                        <td className="px-4 py-3 text-brand-slate">{(currentPage - 1) * perPage + i + 1}</td>
                        <td className="px-4 py-3 font-medium text-brand-navy">{r.nome}</td>
                        <td className="px-4 py-3 text-brand-slate">{r.email}</td>
                        <td className="px-4 py-3 text-brand-slate">{r.telefone}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-widest ${r.tipo === 'empresa' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>
                            {r.tipo}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-brand-slate text-xs">{r.q11_prioridade || '—'}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 text-[10px] font-bold ${
                            r.q12_como_avancar === 'E-book' ? 'bg-purple-100 text-purple-700' :
                            r.q12_como_avancar === 'Curso em vídeo e material de apoio' ? 'bg-green-100 text-green-700' :
                            r.q12_como_avancar === 'Consultoria personalizada' ? 'bg-red-100 text-red-700' :
                            'text-brand-slate'
                          }`}>
                            {r.q12_como_avancar || '—'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-brand-slate text-xs">{r.created_at ? new Date(r.created_at).toLocaleDateString('pt-BR') : '—'}</td>
                        <td className="px-4 py-3 text-brand-slate text-xs">{r.created_at ? new Date(r.created_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between px-4 py-3 border-t border-brand-border">
                  <p className="text-[10px] text-brand-slate">
                    Mostrando {(currentPage - 1) * perPage + 1}–{Math.min(currentPage * perPage, filtered.length)} de {filtered.length}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="p-1 border border-brand-border hover:border-brand-navy disabled:opacity-30"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="p-1 border border-brand-border hover:border-brand-navy disabled:opacity-30"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </Card>
      </main>

      {/* Detail Modal */}
      {selectedResposta && (
        <DetailModal resposta={selectedResposta} onClose={() => setSelectedResposta(null)} />
      )}
    </div>
  );
}
