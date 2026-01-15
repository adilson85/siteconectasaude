import { Metadata } from 'next';
import Link from 'next/link';
import {
  Smartphone,
  Send,
  CheckCircle2,
  XCircle,
  Calendar,
  Clock,
  ArrowRight,
  Shield,
  Database,
  Link2,
  FileSpreadsheet,
  Webhook,
  Lock,
  Eye,
  UserCheck,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Nossa Solução',
  description: 'Entenda como o Conecta Saúde funciona: da integração ao acompanhamento, com segurança e conformidade LGPD.',
};

export default function SolucaoPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 pt-24 pb-16">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center text-white">
            <h1 className="text-4xl font-bold sm:text-5xl">
              Como funciona a solução completa
            </h1>
            <p className="mt-4 text-xl text-primary-50">
              Da integração com sua agenda até o acompanhamento em tempo real
            </p>
          </div>
        </div>
      </section>

      {/* Jornada do Paciente */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Jornada do paciente
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Acompanhe passo a passo como o paciente interage com o sistema
            </p>
          </div>

          <div className="mx-auto max-w-4xl space-y-8">
            {/* Passo 1 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white font-bold">
                  1
                </div>
              </div>
              <div className="flex-1">
                <div className="card">
                  <div className="flex items-start gap-4">
                    <Calendar className="h-6 w-6 text-primary-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Agendamento realizado
                      </h3>
                      <p className="text-gray-600">
                        O paciente agenda sua consulta ou exame na unidade de saúde (presencial, telefone ou sistema online).
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Passo 2 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white font-bold">
                  2
                </div>
              </div>
              <div className="flex-1">
                <div className="card bg-primary-50 border-primary-200">
                  <div className="flex items-start gap-4">
                    <Smartphone className="h-6 w-6 text-primary-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Recebe mensagem de confirmação
                      </h3>
                      <p className="text-gray-700 mb-3">
                        48h antes (ou no prazo configurado), o paciente recebe via WhatsApp ou SMS:
                      </p>
                      <div className="bg-white rounded-lg p-4 border border-gray-200">
                        <p className="text-sm text-gray-800">
                          Olá, [Nome]! Você tem consulta com Dr. [Nome] em [Data] às [Hora] na [Unidade].
                          <br /><br />
                          Responda:
                          <br />• 1 - Confirmo
                          <br />• 2 - Preciso remarcar
                          <br />• 3 - Desejo cancelar
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Passo 3 - Confirmado */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white font-bold">
                  3A
                </div>
              </div>
              <div className="flex-1">
                <div className="card border-green-200 bg-green-50">
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Paciente confirma presença
                      </h3>
                      <p className="text-gray-700">
                        Sistema registra a confirmação e envia um lembrete no dia anterior ou no dia do atendimento.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Passo 3 - Remarcar */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-600 text-white font-bold">
                  3B
                </div>
              </div>
              <div className="flex-1">
                <div className="card border-yellow-200 bg-yellow-50">
                  <div className="flex items-start gap-4">
                    <Clock className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Paciente precisa remarcar
                      </h3>
                      <p className="text-gray-700">
                        Sistema guia o paciente no processo de remarcação e notifica a unidade. A vaga liberada entra automaticamente na fila de reposição.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Passo 3 - Cancelar */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white font-bold">
                  3C
                </div>
              </div>
              <div className="flex-1">
                <div className="card border-red-200 bg-red-50">
                  <div className="flex items-start gap-4">
                    <XCircle className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Paciente cancela
                      </h3>
                      <p className="text-gray-700">
                        Vaga é liberada imediatamente e oferecida para outros pacientes na fila de espera.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Passo 4 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white font-bold">
                  4
                </div>
              </div>
              <div className="flex-1">
                <div className="card">
                  <div className="flex items-start gap-4">
                    <Send className="h-6 w-6 text-primary-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Lembrete final
                      </h3>
                      <p className="text-gray-600">
                        No dia anterior ou no dia do atendimento, o paciente recebe um lembrete reforçando data, hora e local.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrações */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Integrações flexíveis
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Conectamos com seu sistema atual de diversas formas
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="card text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-100">
                <Link2 className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                API REST
              </h3>
              <p className="text-gray-600">
                Integração direta e em tempo real com seu sistema de agendamento através de API moderna e documentada.
              </p>
            </div>

            <div className="card text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-100">
                <Webhook className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Webhooks
              </h3>
              <p className="text-gray-600">
                Receba notificações instantâneas sobre confirmações, remarcações e cancelamentos no seu sistema.
              </p>
            </div>

            <div className="card text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-100">
                <FileSpreadsheet className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Importação
              </h3>
              <p className="text-gray-600">
                Sem sistema integrado? Importe sua agenda através de planilhas (Excel/CSV) de forma simples e rápida.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Segurança e LGPD */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Segurança e conformidade LGPD
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Seus dados e os dados dos seus pacientes estão seguros
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-100">
                <Shield className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Criptografia
              </h3>
              <p className="text-sm text-gray-600">
                Todos os dados são criptografados em trânsito e em repouso
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-100">
                <Database className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Armazenamento
              </h3>
              <p className="text-sm text-gray-600">
                Infraestrutura em nuvem brasileira com backup redundante
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-100">
                <Eye className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Auditoria
              </h3>
              <p className="text-sm text-gray-600">
                Registro completo de acessos e modificações
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-100">
                <UserCheck className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Consentimento
              </h3>
              <p className="text-sm text-gray-600">
                Gestão transparente de consentimento e preferências
              </p>
            </div>
          </div>

          <div className="mt-12 mx-auto max-w-3xl">
            <div className="card bg-primary-50 border-primary-200">
              <div className="flex items-start gap-4">
                <Lock className="h-8 w-8 text-primary-600 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    Conformidade total com a LGPD
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-primary-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Minimização de dados: coletamos apenas o necessário</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-primary-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Finalidade específica: uso apenas para confirmação de agendamentos</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-primary-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Direitos do titular: acesso, correção, exclusão e portabilidade garantidos</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-primary-600 mr-2 flex-shrink-0 mt-0.5" />
                      <span>Transparência: políticas claras e acessíveis</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Pronto para conhecer a solução na prática?
            </h2>
            <p className="mt-4 text-xl text-primary-50">
              Agende uma demonstração personalizada para sua instituição
            </p>
            <div className="mt-8">
              <Link
                href="/contato"
                className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-base font-semibold text-primary-600 shadow-lg hover:bg-gray-50 transition-colors"
              >
                Agendar demonstração
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
