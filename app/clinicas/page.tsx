import { Metadata } from 'next';
import Link from 'next/link';
import {
  TrendingUp,
  Calendar,
  Star,
  DollarSign,
  BarChart3,
  Clock,
  CheckCircle2,
  ArrowRight,
  Smartphone,
  Users,
  Target,
  Zap,
} from 'lucide-react';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Para Clínicas e Consultórios',
  description: 'Aumente a ocupação da agenda, reduza faltas e melhore a experiência dos seus pacientes com confirmação automática inteligente.',
};

export default function ClinicasPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 pt-24 pb-16">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center text-white">
            <h1 className="text-4xl font-bold sm:text-5xl">
              Solução para clínicas e consultórios
            </h1>
            <p className="mt-4 text-xl text-primary-50">
              Aumente a ocupação da agenda, reduza faltas e ofereça uma experiência moderna aos seus pacientes
            </p>
          </div>
        </div>
      </section>

      {/* Impacto do no-show */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              O impacto das faltas no setor privado
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Cada falta não avisada representa perda de receita e oportunidade
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="card border-l-4 border-l-red-500">
              <DollarSign className="h-8 w-8 text-red-600 mb-3" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Receita desperdiçada
              </h3>
              <p className="text-gray-600">
                Cada horário vazio por falta não avisada é uma consulta que poderia ter sido realizada e faturada.
              </p>
            </div>

            <div className="card border-l-4 border-l-red-500">
              <Calendar className="h-8 w-8 text-red-600 mb-3" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Agenda subutilizada
              </h3>
              <p className="text-gray-600">
                Taxas de ocupação abaixo do potencial por faltas não gerenciadas adequadamente.
              </p>
            </div>

            <div className="card border-l-4 border-l-red-500">
              <Clock className="h-8 w-8 text-red-600 mb-3" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Tempo da equipe
              </h3>
              <p className="text-gray-600">
                Recepção gasta horas fazendo ligações de confirmação e remarcação manualmente.
              </p>
            </div>

            <div className="card border-l-4 border-l-red-500">
              <Star className="h-8 w-8 text-red-600 mb-3" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Experiência do paciente
              </h3>
              <p className="text-gray-600">
                Pacientes esperam na linha ou precisam ir presencialmente para remarcar uma consulta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Resultados esperados */}
      <section className="section-padding bg-gradient-to-br from-primary-50 to-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Resultados que você pode esperar
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Impactos reais na gestão e na operação da clínica
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="card bg-white">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Maior ocupação da agenda
              </h3>
              <p className="text-gray-600">
                Reduza horários ociosos e aumente o aproveitamento da sua capacidade de atendimento.
              </p>
            </div>

            <div className="card bg-white">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                <Target className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Previsibilidade
              </h3>
              <p className="text-gray-600">
                Saiba com antecedência quantos pacientes virão e planeje melhor o dia da clínica.
              </p>
            </div>

            <div className="card bg-white">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
                <Clock className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Otimização de tempo
              </h3>
              <p className="text-gray-600">
                Libere sua recepção das ligações repetitivas para focar no atendimento presencial.
              </p>
            </div>

            <div className="card bg-white">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100">
                <Star className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Experiência moderna
              </h3>
              <p className="text-gray-600">
                Pacientes confirmam e remarcam pelo WhatsApp, sem precisar ligar ou ir até a clínica.
              </p>
            </div>

            <div className="card bg-white">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100">
                <BarChart3 className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Dados e indicadores
              </h3>
              <p className="text-gray-600">
                Dashboards com métricas para avaliar desempenho e identificar oportunidades.
              </p>
            </div>

            <div className="card bg-white">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-pink-100">
                <Zap className="h-6 w-6 text-pink-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Reposição automática
              </h3>
              <p className="text-gray-600">
                Vagas liberadas são oferecidas automaticamente para pacientes em lista de espera.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Casos de uso */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Funciona para diferentes especialidades
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="card">
              <h4 className="font-semibold text-gray-900 mb-2">Consultórios médicos</h4>
              <p className="text-sm text-gray-600">
                Clínica geral, cardiologia, ortopedia, pediatria, ginecologia, entre outras
              </p>
            </div>

            <div className="card">
              <h4 className="font-semibold text-gray-900 mb-2">Odontologia</h4>
              <p className="text-sm text-gray-600">
                Consultas, procedimentos, limpezas, tratamentos ortodônticos
              </p>
            </div>

            <div className="card">
              <h4 className="font-semibold text-gray-900 mb-2">Psicologia</h4>
              <p className="text-sm text-gray-600">
                Sessões individuais, terapia de grupo, avaliações psicológicas
              </p>
            </div>

            <div className="card">
              <h4 className="font-semibold text-gray-900 mb-2">Fisioterapia</h4>
              <p className="text-sm text-gray-600">
                Sessões de reabilitação, RPG, pilates terapêutico
              </p>
            </div>

            <div className="card">
              <h4 className="font-semibold text-gray-900 mb-2">Exames e diagnóstico</h4>
              <p className="text-sm text-gray-600">
                Laboratórios, imagem, ultrassom, ressonância, endoscopia
              </p>
            </div>

            <div className="card">
              <h4 className="font-semibold text-gray-900 mb-2">Outros profissionais</h4>
              <p className="text-sm text-gray-600">
                Nutrição, fonoaudiologia, terapia ocupacional, acupuntura
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Como funciona para clínicas */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Simples de implementar
            </h2>
          </div>

          <div className="mx-auto max-w-3xl space-y-6">
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white font-bold">
                1
              </div>
              <div className="flex-1 card">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Demonstração personalizada
                </h3>
                <p className="text-gray-600">
                  Conheça a plataforma e veja como funcionará na sua clínica. Sem compromisso.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white font-bold">
                2
              </div>
              <div className="flex-1 card">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Integração com sua agenda
                </h3>
                <p className="text-gray-600">
                  Conectamos com seu sistema atual (Doctoralia, iClinic, MedPlus, etc.) ou importamos via planilha.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white font-bold">
                3
              </div>
              <div className="flex-1 card">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Personalização das mensagens
                </h3>
                <p className="text-gray-600">
                  Ajustamos o tom e conteúdo das mensagens para refletir a identidade da sua clínica.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white font-bold">
                4
              </div>
              <div className="flex-1 card">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Treinamento rápido
                </h3>
                <p className="text-gray-600">
                  Capacitamos sua equipe em poucos minutos para usar o painel e interpretar relatórios.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-white font-bold">
                5
              </div>
              <div className="flex-1 card border-green-200 bg-green-50">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Pronto! Comece a reduzir faltas
                </h3>
                <p className="text-gray-700">
                  Em 3 a 6 meses você estará com o sistema totalmente implementado e operando com confirmações automáticas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diferencial */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl">
            <div className="card bg-gradient-to-br from-primary-600 to-primary-700 text-white p-8">
              <Smartphone className="h-12 w-12 mb-4" />
              <h2 className="text-2xl font-bold mb-4">
                Mais que confirmação: uma experiência completa
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 mr-3 flex-shrink-0 mt-0.5" />
                  <span>Lembretes inteligentes em múltiplos momentos</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 mr-3 flex-shrink-0 mt-0.5" />
                  <span>Remarcação guiada pelo WhatsApp, sem ligações</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 mr-3 flex-shrink-0 mt-0.5" />
                  <span>Fila de reposição automática para vagas liberadas</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 mr-3 flex-shrink-0 mt-0.5" />
                  <span>Dashboard em tempo real com indicadores de desempenho</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 mr-3 flex-shrink-0 mt-0.5" />
                  <span>Segurança e conformidade LGPD garantidas</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Formulário */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Agende uma demonstração
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Veja na prática como o Conecta Saúde pode aumentar a ocupação da sua agenda e melhorar a experiência dos pacientes
              </p>
            </div>
            <div className="card max-w-2xl mx-auto bg-white">
              <ContactForm 
                ctaText="Agendar demonstração"
                defaultTipo="Clínica"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
