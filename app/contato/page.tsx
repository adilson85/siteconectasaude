import { Metadata } from 'next';
import { Mail, Phone, MapPin, MessageCircle, Clock } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { getWhatsAppLink } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Contato',
  description: 'Entre em contato com o Conecta Saúde. Agende uma demonstração ou tire suas dúvidas sobre nossa solução.',
};

export default function ContatoPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 pt-24 pb-16">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center text-white">
            <h1 className="text-4xl font-bold sm:text-5xl">
              Entre em contato
            </h1>
            <p className="mt-4 text-xl text-primary-50">
              Estamos prontos para ajudar você a reduzir faltas e otimizar sua agenda
            </p>
          </div>
        </div>
      </section>

      {/* Conteúdo Principal */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            {/* Informações de Contato */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Fale conosco
              </h2>
              <p className="text-gray-600 mb-8">
                Preencha o formulário ao lado ou use um dos canais abaixo para entrar em contato.
              </p>

              <div className="space-y-6">
                {/* WhatsApp */}
                <a
                  href={getWhatsAppLink('Olá! Quero saber mais sobre o Conecta Saúde.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card flex items-start gap-4 hover:shadow-lg hover:border-primary-300 transition-all cursor-pointer"
                >
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                      <MessageCircle className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">WhatsApp</h3>
                    <p className="text-sm text-gray-600">
                      Resposta rápida via WhatsApp
                    </p>
                    <span className="text-sm text-primary-600 font-medium mt-1 inline-block">
                      Clique para conversar →
                    </span>
                  </div>
                </a>

                {/* E-mail */}
                <div className="card flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100">
                      <Mail className="h-6 w-6 text-primary-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">E-mail</h3>
                    <a
                      href="mailto:contato@conectasaude.com.br"
                      className="text-sm text-gray-600 hover:text-primary-600"
                    >
                      contato@conectasaude.com.br
                    </a>
                  </div>
                </div>

                {/* Localização */}
                <div className="card flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                      <MapPin className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Localização</h3>
                    <p className="text-sm text-gray-600">
                      Santa Catarina, Brasil
                    </p>
                  </div>
                </div>

                {/* Horário */}
                <div className="card flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100">
                      <Clock className="h-6 w-6 text-orange-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Horário de atendimento</h3>
                    <p className="text-sm text-gray-600">
                      Segunda a sexta: 8h às 18h
                    </p>
                  </div>
                </div>
              </div>

              {/* Nota */}
              <div className="mt-8 p-4 bg-primary-50 rounded-lg border border-primary-200">
                <p className="text-sm text-gray-700">
                  <strong className="text-primary-700">Nota:</strong> Respondemos todas as solicitações em até 24 horas úteis.
                </p>
              </div>
            </div>

            {/* Formulário */}
            <div className="lg:col-span-2">
              <div className="card">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Solicite uma demonstração
                </h2>
                <p className="text-gray-600 mb-8">
                  Preencha o formulário abaixo e nossa equipe entrará em contato para agendar uma apresentação personalizada da solução.
                </p>
                <ContactForm ctaText="Enviar solicitação" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Rápido */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
              Perguntas frequentes sobre contato
            </h2>
            <div className="space-y-6">
              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Quanto custa uma demonstração?
                </h3>
                <p className="text-gray-600">
                  A demonstração é totalmente gratuita e sem compromisso. É uma oportunidade para você conhecer a plataforma e entender como ela pode ajudar sua instituição.
                </p>
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Quanto tempo dura a demonstração?
                </h3>
                <p className="text-gray-600">
                  Geralmente entre 30 e 45 minutos, dependendo do nível de detalhamento desejado e das suas dúvidas específicas.
                </p>
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Posso agendar uma reunião presencial?
                </h3>
                <p className="text-gray-600">
                  Sim! Embora nossas demonstrações sejam geralmente online para facilitar o processo, podemos agendar visitas presenciais em casos específicos, principalmente para prefeituras e instituições de grande porte.
                </p>
              </div>

              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Vocês atendem em todo o Brasil?
                </h3>
                <p className="text-gray-600">
                  Sim! Nossa solução funciona 100% online e atendemos instituições de saúde em qualquer região do Brasil.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
