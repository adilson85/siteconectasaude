import { Metadata } from 'next';
import Link from 'next/link';
import {
  Users,
  TrendingDown,
  BarChart3,
  Clock,
  Building2,
  CheckCircle2,
  ArrowRight,
  FileText,
  Settings,
  Zap,
} from 'lucide-react';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Para Prefeituras e SUS',
  description: 'Reduza faltas, otimize recursos e melhore o atendimento no SUS com confirmação automática e gestão inteligente de agendamentos.',
};

export default function PrefeiturasPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 pt-24 pb-16">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center text-white">
            <h1 className="text-4xl font-bold sm:text-5xl">
              Solução para prefeituras e gestão do SUS
            </h1>
            <p className="mt-4 text-xl text-primary-50">
              Reduza faltas, otimize recursos públicos e melhore a qualidade do atendimento à população
            </p>
          </div>
        </div>
      </section>

      {/* Desafios do SUS */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Desafios da atenção básica
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Problemas comuns que o Conecta Saúde ajuda a resolver
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="card border-l-4 border-l-red-500">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Faltas em massa
              </h3>
              <p className="text-gray-600">
                Taxas de no-show chegam a 30-40% em algumas unidades, gerando ociosidade e desperdício de recursos públicos.
              </p>
            </div>

            <div className="card border-l-4 border-l-red-500">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Filas crescentes
              </h3>
              <p className="text-gray-600">
                Pacientes aguardam meses por consultas enquanto vagas são desperdiçadas por faltas não avisadas.
              </p>
            </div>

            <div className="card border-l-4 border-l-red-500">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Equipe sobrecarregada
              </h3>
              <p className="text-gray-600">
                Recepcionistas passam horas fazendo ligações para confirmar consultas, tirando tempo de outras atividades.
              </p>
            </div>

            <div className="card border-l-4 border-l-red-500">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Falta de indicadores
              </h3>
              <p className="text-gray-600">
                Gestores não têm dados precisos para identificar problemas e tomar decisões baseadas em evidências.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios para Prefeituras */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Benefícios diretos para a gestão pública
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="card">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                <TrendingDown className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Redução de faltas
              </h3>
              <p className="text-gray-600">
                Diminua significativamente o índice de no-show através de confirmação e lembretes automáticos.
              </p>
            </div>

            <div className="card">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Mais pessoas atendidas
              </h3>
              <p className="text-gray-600">
                Aproveite melhor a capacidade instalada e reduza filas com a fila de reposição automática.
              </p>
            </div>

            <div className="card">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
                <Clock className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Economia de tempo
              </h3>
              <p className="text-gray-600">
                Libere sua equipe de ligações repetitivas para focar no atendimento de qualidade.
              </p>
            </div>

            <div className="card">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100">
                <BarChart3 className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Gestão baseada em dados
              </h3>
              <p className="text-gray-600">
                Dashboards e relatórios por unidade, especialidade e período para tomada de decisão.
              </p>
            </div>

            <div className="card">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100">
                <Building2 className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Visão por unidade
              </h3>
              <p className="text-gray-600">
                Acompanhe o desempenho de cada UBS, ESF ou CAPS individualmente.
              </p>
            </div>

            <div className="card">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-pink-100">
                <CheckCircle2 className="h-6 w-6 text-pink-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Melhor experiência
              </h3>
              <p className="text-gray-600">
                Cidadão recebe confirmação no celular, pode remarcar facilmente e se sente mais cuidado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Como implementamos */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Implementação simples e rápida
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Do diagnóstico ao acompanhamento, estamos com você
            </p>
          </div>

          <div className="mx-auto max-w-3xl space-y-6">
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white font-bold">
                1
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  Diagnóstico gratuito
                </h3>
                <p className="text-gray-600">
                  Analisamos sua realidade atual: volume de agendamentos, taxa de faltas, estrutura de dados.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white font-bold">
                2
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  Planejamento personalizado
                </h3>
                <p className="text-gray-600">
                  Desenhamos a solução ideal para sua secretaria: unidades prioritárias, fluxos de mensagens, integrações.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white font-bold">
                3
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  Configuração e integração
                </h3>
                <p className="text-gray-600">
                  Conectamos com seu sistema ou configuramos importação. Ajustamos mensagens e regras ao seu contexto.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white font-bold">
                4
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  Treinamento da equipe
                </h3>
                <p className="text-gray-600">
                  Capacitamos gestores e equipes para usar o painel e interpretar os indicadores.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white font-bold">
                5
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  Piloto e ajustes
                </h3>
                <p className="text-gray-600">
                  Começamos com uma ou duas unidades para validar, ajustar e depois expandir gradualmente.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-white font-bold">
                6
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  Acompanhamento contínuo
                </h3>
                <p className="text-gray-600">
                  Suporte permanente, relatórios mensais e reuniões de acompanhamento para garantir resultados.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Relatórios e Indicadores */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Indicadores para gestão eficiente
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Dados que ajudam na tomada de decisão
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="card bg-white">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900">Taxa de confirmação</h4>
                <BarChart3 className="h-5 w-5 text-primary-600" />
              </div>
              <p className="text-sm text-gray-600">
                % de pacientes que confirmam presença após o envio da mensagem
              </p>
            </div>

            <div className="card bg-white">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900">Taxa de comparecimento</h4>
                <BarChart3 className="h-5 w-5 text-primary-600" />
              </div>
              <p className="text-sm text-gray-600">
                % de pacientes que efetivamente comparecem após confirmar
              </p>
            </div>

            <div className="card bg-white">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900">Taxa de no-show</h4>
                <BarChart3 className="h-5 w-5 text-primary-600" />
              </div>
              <p className="text-sm text-gray-600">
                % de faltas sem aviso prévio antes e depois da solução
              </p>
            </div>

            <div className="card bg-white">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900">Vagas reaproveitadas</h4>
                <Users className="h-5 w-5 text-primary-600" />
              </div>
              <p className="text-sm text-gray-600">
                Número de vagas liberadas e redistribuídas pela fila de reposição
              </p>
            </div>

            <div className="card bg-white">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900">Desempenho por unidade</h4>
                <Building2 className="h-5 w-5 text-primary-600" />
              </div>
              <p className="text-sm text-gray-600">
                Comparativo de indicadores entre as diferentes unidades
              </p>
            </div>

            <div className="card bg-white">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900">Evolução temporal</h4>
                <TrendingDown className="h-5 w-5 text-primary-600" />
              </div>
              <p className="text-sm text-gray-600">
                Gráficos de evolução dos indicadores ao longo do tempo
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Formulário */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Solicite um diagnóstico gratuito
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Vamos analisar a realidade da sua secretaria de saúde e apresentar uma proposta personalizada
              </p>
            </div>
            <div className="card max-w-2xl mx-auto">
              <ContactForm 
                ctaText="Solicitar diagnóstico gratuito"
                defaultTipo="Prefeitura"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
