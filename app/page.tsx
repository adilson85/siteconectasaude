import { Metadata } from 'next';
import Link from 'next/link';
import {
  CheckCircle2,
  MessageSquare,
  BarChart3,
  Calendar,
  Bell,
  Users,
  Shield,
  Zap,
  FileCheck,
  RefreshCw,
  ListChecks,
  TrendingUp,
  Clock,
  Target,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import FeatureGrid, { Feature } from '@/components/FeatureGrid';
import FAQAccordion, { FAQItem } from '@/components/FAQAccordion';
import ContactForm from '@/components/ContactForm';
import { getWhatsAppLink } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Conecta Saúde - Reduza faltas e aumente a eficiência dos agendamentos',
  description: 'Confirmação e lembretes automáticos por WhatsApp/SMS, remarcação simples e painel de indicadores para gestão na saúde. Reduza o no-show e otimize sua agenda.',
};

const features: Feature[] = [
  {
    icon: MessageSquare,
    title: 'Confirmação por WhatsApp/SMS',
    description: 'Envio automático de mensagens de confirmação para os pacientes através dos canais que eles mais utilizam.',
  },
  {
    icon: Bell,
    title: 'Lembretes inteligentes',
    description: 'Sistema de lembretes personalizados enviados no momento certo para reduzir faltas.',
  },
  {
    icon: RefreshCw,
    title: 'Remarcação guiada',
    description: 'Paciente pode remarcar facilmente através do próprio WhatsApp, sem precisar ligar.',
  },
  {
    icon: Users,
    title: 'Fila de reposição',
    description: 'Vagas liberadas são automaticamente oferecidas para pacientes na fila de espera.',
  },
  {
    icon: ListChecks,
    title: 'Classificação de status',
    description: 'Acompanhe em tempo real: confirmado, reagendado, cancelado ou sem resposta.',
  },
  {
    icon: BarChart3,
    title: 'Relatórios e dashboards',
    description: 'Indicadores completos para tomada de decisão baseada em dados reais.',
  },
  {
    icon: Target,
    title: 'Segmentação avançada',
    description: 'Visualize dados por unidade, profissional, serviço ou período desejado.',
  },
  {
    icon: Zap,
    title: 'Trilhas personalizáveis',
    description: 'Configure o fluxo de comunicação de acordo com a realidade da sua instituição.',
  },
  {
    icon: FileCheck,
    title: 'Auditoria e rastreabilidade',
    description: 'Registro completo de todas as comunicações e ações realizadas no sistema.',
  },
  {
    icon: Shield,
    title: 'LGPD e segurança',
    description: 'Conformidade com a legislação de proteção de dados por padrão.',
  },
];

const faqItems: FAQItem[] = [
  {
    question: 'O Conecta Saúde integra com meu sistema atual?',
    answer: 'Sim! Oferecemos integração via API, webhooks ou importação de planilhas. Nossa equipe técnica trabalha junto com você para garantir uma integração suave com seu sistema de agendamento atual.',
  },
  {
    question: 'É necessário que o paciente tenha WhatsApp?',
    answer: 'Não necessariamente. O sistema também funciona com SMS. Priorizamos WhatsApp pela praticidade e baixo custo, mas garantimos que todos os pacientes sejam alcançados através do canal disponível.',
  },
  {
    question: 'Como funciona em relação à LGPD?',
    answer: 'O Conecta Saúde foi desenvolvido com conformidade à LGPD desde o início. Todos os dados são tratados com finalidade específica, armazenados de forma segura, e o paciente tem controle sobre suas informações. Fornecemos documentação completa para adequação legal.',
  },
  {
    question: 'Quanto tempo leva para implementar?',
    answer: 'A implementação completa leva de 3 a 6 meses, dependendo da complexidade da integração e do tamanho da instituição. Isso inclui configuração, importação de dados, treinamento da equipe, período de testes e ajustes.',
  },
  {
    question: 'Funciona para consultas e exames?',
    answer: 'Sim! O sistema é flexível e funciona para qualquer tipo de agendamento: consultas médicas, exames laboratoriais, exames de imagem, procedimentos, entre outros.',
  },
  {
    question: 'Como vocês medem a redução de faltas?',
    answer: 'Fornecemos dashboards com indicadores claros: taxa de confirmação, taxa de comparecimento, faltas por período, comparativos antes e depois da implantação, entre outros. Todos os dados são apresentados de forma visual e acessível.',
  },
  {
    question: 'O paciente consegue remarcar sozinho?',
    answer: 'Sim! Através de uma conversa guiada pelo WhatsApp, o paciente pode informar que não poderá comparecer e, se configurado, até mesmo escolher uma nova data disponível. Isso reduz drasticamente o volume de ligações para a unidade.',
  },
  {
    question: 'Há suporte e treinamento?',
    answer: 'Sim! Oferecemos treinamento inicial completo para sua equipe e suporte contínuo via WhatsApp, e-mail ou telefone. Nossa equipe está sempre disponível para ajudar.',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 pt-24 pb-20 sm:pt-32 sm:pb-28">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10"></div>
        <div className="container-custom relative">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Reduza faltas e aumente a eficiência dos agendamentos na saúde
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-primary-50 sm:text-2xl">
              Confirmação e lembretes automáticos por WhatsApp/SMS, remarcação simples e painel de indicadores para gestão.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/contato" className="btn-primary bg-white text-primary-600 hover:bg-gray-50">
                Agendar demonstração
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border-2 border-white bg-transparent px-6 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* O Problema */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              O problema do no-show na saúde
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              As faltas em consultas e exames geram impactos sérios na gestão da saúde
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                <Clock className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Agenda ociosa</h3>
              <p className="mt-2 text-gray-600">
                Horários vagos que poderiam atender outros pacientes
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                <Users className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Fila crescendo</h3>
              <p className="mt-2 text-gray-600">
                Pacientes aguardando enquanto vagas são desperdiçadas
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                <RefreshCw className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Retrabalho</h3>
              <p className="mt-2 text-gray-600">
                Equipe sobrecarregada com ligações e remarcações
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                <TrendingUp className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Desperdício</h3>
              <p className="mt-2 text-gray-600">
                Recursos públicos ou privados não aproveitados
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Como funciona na prática
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Um processo simples e automático que economiza tempo e reduz faltas
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="card text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white text-xl font-bold mb-4">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Integração
              </h3>
              <p className="text-gray-600">
                Conectamos com sua agenda atual ou importamos os dados de agendamentos
              </p>
            </div>
            <div className="card text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white text-xl font-bold mb-4">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Confirmação automática
              </h3>
              <p className="text-gray-600">
                Paciente recebe mensagem e confirma presença direto pelo celular
              </p>
            </div>
            <div className="card text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white text-xl font-bold mb-4">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Lembretes e remarcação
              </h3>
              <p className="text-gray-600">
                Lembretes inteligentes e opção de remarcar de forma simples
              </p>
            </div>
            <div className="card text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white text-xl font-bold mb-4">
                4
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Gestão e indicadores
              </h3>
              <p className="text-gray-600">
                Painel completo com dados em tempo real e fila de reposição automática
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Benefícios para toda a equipe
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-6 flex items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100">
                  <BarChart3 className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="ml-4 text-2xl font-bold text-gray-900">Para a gestão</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary-600" />
                  <span className="ml-3 text-gray-700">
                    <strong>Eficiência operacional:</strong> aproveite melhor a capacidade instalada
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary-600" />
                  <span className="ml-3 text-gray-700">
                    <strong>Previsibilidade:</strong> saiba com antecedência quantos pacientes realmente virão
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary-600" />
                  <span className="ml-3 text-gray-700">
                    <strong>Redução de perdas:</strong> menos faltas significa melhor uso dos recursos
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary-600" />
                  <span className="ml-3 text-gray-700">
                    <strong>Indicadores claros:</strong> dados precisos para tomada de decisão
                  </span>
                </li>
              </ul>
            </div>
            <div>
              <div className="mb-6 flex items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary-100">
                  <Users className="h-6 w-6 text-secondary-600" />
                </div>
                <h3 className="ml-4 text-2xl font-bold text-gray-900">Para a equipe</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-secondary-600" />
                  <span className="ml-3 text-gray-700">
                    <strong>Menos ligações:</strong> redução drástica de ligações para confirmação
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-secondary-600" />
                  <span className="ml-3 text-gray-700">
                    <strong>Menos retrabalho:</strong> automação de tarefas repetitivas
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-secondary-600" />
                  <span className="ml-3 text-gray-700">
                    <strong>Fluxo organizado:</strong> fila de reposição gerenciada automaticamente
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-secondary-600" />
                  <span className="ml-3 text-gray-700">
                    <strong>Mais tempo:</strong> foco no atendimento, não em tarefas administrativas
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Recursos */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Recursos completos
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Tudo que você precisa para reduzir faltas e melhorar a gestão de agendamentos
            </p>
          </div>
          <FeatureGrid features={features} columns={3} />
        </div>
      </section>

      {/* Prova Social */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-4xl">
            <div className="rounded-2xl border-2 border-primary-200 bg-gradient-to-br from-primary-50 to-white p-8 text-center">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary-600">
                <CheckCircle2 className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl mb-4">
                Participante do Programa Nascer (SC)
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                O Conecta Saúde é uma startup participante do <strong>Programa Nascer</strong>, iniciativa do Governo de Santa Catarina que apoia empresas inovadoras com potencial de crescimento. Estamos comprometidos em levar tecnologia de qualidade para melhorar a saúde pública e privada em todo o Brasil.
              </p>
            </div>

            {/* Parceiros/Depoimentos */}
            <div className="mt-16">
              <h3 className="text-center text-2xl font-bold text-gray-900 mb-8">
                Em processo de validação
              </h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="card text-center">
                  <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-gray-200 flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-400">?</span>
                  </div>
                  <p className="text-sm text-gray-600 italic">
                    Projeto piloto em andamento
                  </p>
                </div>
                <div className="card text-center">
                  <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-gray-200 flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-400">?</span>
                  </div>
                  <p className="text-sm text-gray-600 italic">
                    Em fase de testes
                  </p>
                </div>
                <div className="card text-center">
                  <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-gray-200 flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-400">?</span>
                  </div>
                  <p className="text-sm text-gray-600 italic">
                    Seja um dos primeiros
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Perguntas frequentes
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Tire suas dúvidas sobre o Conecta Saúde
            </p>
          </div>
          <div className="mx-auto max-w-3xl">
            <FAQAccordion items={faqItems} />
          </div>
        </div>
      </section>

      {/* CTA Final + Formulário */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Quer reduzir faltas na sua unidade?
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Preencha o formulário abaixo e nossa equipe entrará em contato para agendar uma demonstração personalizada
              </p>
            </div>
            <div className="card max-w-2xl mx-auto">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
