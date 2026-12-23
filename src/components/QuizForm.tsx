import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getSupabase } from '@/lib/supabase';

type QuestionType = 'text' | 'single' | 'multiple' | 'open';

interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options?: string[];
  hasOther?: boolean;
  required?: boolean;
}

const quizQuestions: Question[] = [
  {
    id: 'q4_empresa_area',
    text: 'Empresa ou área de atuação',
    type: 'text',
    required: true,
  },
  {
    id: 'q5_cargo',
    text: 'Cargo atual',
    type: 'text',
    required: true,
  },
  {
    id: 'q6_nivel_atuacao',
    text: 'Qual é o seu nível de atuação hoje?',
    type: 'single',
    options: [
      'Operacional',
      'Gestão direta (coordenação, supervisão)',
      'Liderança ou estratégico',
      'Consultor ou profissional independente',
    ],
    required: true,
  },
  {
    id: 'q7_performar_mais',
    text: 'Você sente que sua operação ou área poderia performar mais do que performa hoje?',
    type: 'single',
    options: ['Sim, claramente', 'Em alguns pontos', 'Não sei dizer', 'Não'],
    required: true,
  },
  {
    id: 'q8_problemas_gestao',
    text: 'Você sente que existem problemas que não chegam até a gestão ou liderança?',
    type: 'single',
    options: ['Sim', 'Não', 'Não tenho clareza'],
    required: true,
  },
  {
    id: 'q9_realidade_hoje',
    text: 'Qual dessas situações mais se aproxima da sua realidade hoje?',
    type: 'multiple',
    options: [
      'Problemas se repetem com frequência',
      'Equipe pouco participativa',
      'Falta de visibilidade do que acontece na operação',
      'Muitas reuniões, pouca evolução real',
      'Dificuldade em engajar o time',
      'A operação funciona, mas abaixo do potencial',
    ],
    hasOther: true,
    required: true,
  },
  {
    id: 'q10_praticas_estruturadas',
    text: 'Sua organização já possui práticas estruturadas como KPIs, surveys, melhoria contínua?',
    type: 'single',
    options: [
      'Nenhuma',
      'Algumas iniciativas isoladas',
      'Processos estruturados',
    ],
    required: true,
  },
  {
    id: 'q13_frase_realidade',
    text: 'Qual dessas frases mais representa sua realidade?',
    type: 'single',
    options: [
      'A operação roda, mas poderia render mais',
      'Temos estrutura, mas falta evolução consistente',
      'Falta clareza sobre o que realmente acontece',
      'A equipe executa, mas não contribui como poderia',
    ],
    required: true,
  },
  {
    id: 'q14_chamou_atencao',
    text: 'O que mais chamou sua atenção nesse conteúdo?',
    type: 'open',
    required: true,
  },
  {
    id: 'q11_prioridade',
    text: 'Qual a prioridade desse tema para você hoje?',
    type: 'single',
    options: [
      'Baixa (explorando)',
      'Média (planejando agir)',
      'Alta (preciso resolver agora)',
    ],
    required: true,
  },
  {
    id: 'q15_interesse_aplicar',
    text: 'Você tem interesse em aplicar isso na sua realidade?',
    type: 'single',
    options: [
      'Sim, quero aplicar',
      'Tenho interesse, mas ainda estou avaliando',
      'Só estou conhecendo o tema',
    ],
    required: true,
  },
  {
    id: 'q12_como_avancar',
    text: 'Como você prefere avançar?',
    type: 'single',
    options: [
      'E-book',
      'Curso em vídeo e material de apoio',
      'Consultoria personalizada',
    ],
    required: true,
  },
];

interface QuizFormProps {
  formData: {
    nome: string;
    email: string;
    telefone: string;
    tipo: string;
  };
  onBack: () => void;
}

export default function QuizForm({ formData, onBack }: QuizFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [otherText, setOtherText] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [direction, setDirection] = useState(1);

  const totalSteps = quizQuestions.length;
  const question = quizQuestions[currentStep];
  const progress = ((currentStep + 1) / totalSteps) * 100;

  const isCurrentAnswered = () => {
    const answer = answers[question.id];
    if (question.type === 'text' || question.type === 'open') {
      return typeof answer === 'string' && answer.trim() !== '';
    }
    if (question.type === 'single') {
      return typeof answer === 'string' && answer !== '';
    }
    if (question.type === 'multiple') {
      return Array.isArray(answer) && answer.length > 0;
    }
    return false;
  };

  const handleSingleChoice = (option: string) => {
    setAnswers({ ...answers, [question.id]: option });
  };

  const handleMultipleChoice = (option: string) => {
    const current = (answers[question.id] as string[]) || [];
    if (current.includes(option)) {
      setAnswers({ ...answers, [question.id]: current.filter((o) => o !== option) });
    } else {
      setAnswers({ ...answers, [question.id]: [...current, option] });
    }
  };

  const handleTextChange = (value: string) => {
    setAnswers({ ...answers, [question.id]: value });
  };

  const handleOtherToggle = (questionId: string) => {
    const current = (answers[questionId] as string[]) || [];
    if (current.includes('Outra')) {
      setAnswers({ ...answers, [questionId]: current.filter((o) => o !== 'Outra') });
      setOtherText({ ...otherText, [questionId]: '' });
    } else {
      setAnswers({ ...answers, [questionId]: [...current, 'Outra'] });
    }
  };

  const goNext = () => {
    if (currentStep < totalSteps - 1) {
      setDirection(1);
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goPrev = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const finalAnswers: Record<string, string | string[]> = { ...answers };
      // Merge "Outra" text into multiple choice answers
      for (const qId of Object.keys(otherText)) {
        if (otherText[qId] && Array.isArray(finalAnswers[qId])) {
          const arr = finalAnswers[qId] as string[];
          const idx = arr.indexOf('Outra');
          if (idx !== -1) {
            arr[idx] = `Outra: ${otherText[qId]}`;
            finalAnswers[qId] = arr;
          }
        }
      }

      const payload = {
        nome: formData.nome.trim(),
        email: formData.email.trim(),
        telefone: formData.telefone.trim(),
        tipo: formData.tipo,
        ...Object.fromEntries(
          Object.entries(finalAnswers).map(([key, val]) => [
            key,
            Array.isArray(val) ? val.join('; ') : val,
          ])
        ),
      };

      const { error } = await getSupabase().from('respostas').insert([payload]);
      if (error?.code === 'P0001' && error.message === 'Limite temporário de envios') {
        alert('Você atingiu o limite de envios. Aguarde alguns minutos e tente novamente.');
        return;
      }
      if (error) throw error;

      window.location.hash = 'obrigado';
    } catch {
      alert('Erro ao enviar respostas. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16 px-8"
      >
        <CheckCircle2 className="w-20 h-20 text-brand-orange mx-auto mb-8" />
        <h3 className="text-3xl font-bold text-brand-navy mb-4">Obrigado, {formData.nome}!</h3>
        <p className="text-brand-slate text-sm leading-relaxed max-w-md mx-auto">
          Suas respostas foram enviadas com sucesso. Em breve entraremos em contato com mais informações sobre o programa e como ele se aplica ao seu contexto.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="w-full">
      {/* Header with progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={currentStep === 0 ? onBack : goPrev}
            className="text-brand-slate hover:text-brand-navy transition-colors flex items-center gap-1 text-xs font-bold uppercase tracking-widest"
          >
            <ArrowLeft className="w-4 h-4" />
            {currentStep === 0 ? 'Voltar' : 'Anterior'}
          </button>
          <span className="text-[10px] font-bold uppercase tracking-widest text-brand-slate">
            {currentStep + 1} de {totalSteps}
          </span>
        </div>
        <div className="w-full bg-brand-border h-1.5 overflow-hidden">
          <motion.div
            className="h-full bg-brand-orange"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Pre-filled info bar */}
      <div className="flex flex-wrap gap-2 mb-6 p-3 bg-brand-navy/5 border border-brand-border">
        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-navy">{formData.nome}</span>
        <span className="text-[10px] text-brand-slate">•</span>
        <span className="text-[10px] text-brand-slate">{formData.email}</span>
        <span className="text-[10px] text-brand-slate">•</span>
        <span className="text-[10px] text-brand-slate">{formData.telefone}</span>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: direction * 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -40 }}
          transition={{ duration: 0.25 }}
          className="min-h-[280px]"
        >
          <h3 className="text-lg font-bold text-brand-navy mb-2">{question.text}</h3>
          {question.type === 'multiple' && (
            <p className="text-[10px] uppercase tracking-widest text-brand-slate mb-4">Pode marcar mais de uma</p>
          )}

          <div className="space-y-3 mt-6">
            {/* Text input */}
            {(question.type === 'text' || question.type === 'open') && (
              question.type === 'open' ? (
                <textarea
                  value={(answers[question.id] as string) || ''}
                  onChange={(e) => handleTextChange(e.target.value)}
                  placeholder="Digite sua resposta..."
                  className="w-full border border-brand-border p-4 text-sm min-h-[120px] resize-none focus:outline-none focus:border-brand-orange transition-colors rounded-none"
                />
              ) : (
                <Input
                  value={(answers[question.id] as string) || ''}
                  onChange={(e) => handleTextChange(e.target.value)}
                  placeholder="Digite sua resposta..."
                  className="rounded-none border-brand-border h-12"
                />
              )
            )}

            {/* Single choice */}
            {question.type === 'single' && question.options?.map((option) => (
              <label
                key={option}
                onClick={() => handleSingleChoice(option)}
                className={`flex items-center gap-3 cursor-pointer border p-4 transition-all duration-200 ${
                  answers[question.id] === option
                    ? 'border-brand-orange bg-brand-orange/5'
                    : 'border-brand-border hover:border-brand-orange/50'
                }`}
              >
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                  answers[question.id] === option ? 'border-brand-orange' : 'border-brand-border'
                }`}>
                  {answers[question.id] === option && (
                    <div className="w-2 h-2 rounded-full bg-brand-orange" />
                  )}
                </div>
                <span className="text-sm text-brand-navy">{option}</span>
              </label>
            ))}

            {/* Multiple choice */}
            {question.type === 'multiple' && (
              <>
                {question.options?.map((option) => {
                  const selected = ((answers[question.id] as string[]) || []).includes(option);
                  return (
                    <label
                      key={option}
                      onClick={() => handleMultipleChoice(option)}
                      className={`flex items-center gap-3 cursor-pointer border p-4 transition-all duration-200 ${
                        selected
                          ? 'border-brand-orange bg-brand-orange/5'
                          : 'border-brand-border hover:border-brand-orange/50'
                      }`}
                    >
                      <div className={`w-4 h-4 border-2 flex items-center justify-center flex-shrink-0 ${
                        selected ? 'border-brand-orange bg-brand-orange' : 'border-brand-border'
                      }`}>
                        {selected && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="text-sm text-brand-navy">{option}</span>
                    </label>
                  );
                })}
                {question.hasOther && (
                  <>
                    <label
                      onClick={() => handleOtherToggle(question.id)}
                      className={`flex items-center gap-3 cursor-pointer border p-4 transition-all duration-200 ${
                        ((answers[question.id] as string[]) || []).includes('Outra')
                          ? 'border-brand-orange bg-brand-orange/5'
                          : 'border-brand-border hover:border-brand-orange/50'
                      }`}
                    >
                      <div className={`w-4 h-4 border-2 flex items-center justify-center flex-shrink-0 ${
                        ((answers[question.id] as string[]) || []).includes('Outra') ? 'border-brand-orange bg-brand-orange' : 'border-brand-border'
                      }`}>
                        {((answers[question.id] as string[]) || []).includes('Outra') && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="text-sm text-brand-navy">Outra</span>
                    </label>
                    {((answers[question.id] as string[]) || []).includes('Outra') && (
                      <Input
                        value={otherText[question.id] || ''}
                        onChange={(e) => setOtherText({ ...otherText, [question.id]: e.target.value })}
                        placeholder="Descreva..."
                        className="rounded-none border-brand-border h-12 ml-7"
                      />
                    )}
                  </>
                )}
              </>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-end mt-8">
        {currentStep < totalSteps - 1 ? (
          <Button
            onClick={goNext}
            disabled={!isCurrentAnswered()}
            className="bg-brand-navy hover:bg-brand-navy/90 text-white px-8 py-6 text-xs font-bold uppercase tracking-widest rounded-none disabled:opacity-30"
          >
            Próxima
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={!isCurrentAnswered() || isSubmitting}
            className="bg-brand-orange hover:bg-brand-orange/90 text-white px-8 py-6 text-xs font-bold uppercase tracking-widest rounded-none disabled:opacity-30"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                Enviando...
              </>
            ) : (
              'Enviar Respostas'
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
