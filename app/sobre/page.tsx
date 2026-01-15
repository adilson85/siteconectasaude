import { Metadata } from 'next';
import Link from 'next/link';
import {
  Target,
  Eye,
  Heart,
  Award,
  Users,
  ArrowRight,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Sobre Nós',
  description: 'Conheça o Conecta Saúde: nossa missão, visão e compromisso em reduzir faltas e melhorar a gestão de agendamentos na saúde.',
};

export default function SobrePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 pt-24 pb-16">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center text-white">
            <h1 className="text-4xl font-bold sm:text-5xl">
              Sobre o Conecta Saúde
            </h1>
            <p className="mt-4 text-xl text-primary-50">
              Tecnologia e inovação a serviço da saúde pública e privada
            </p>
          </div>
        </div>
      </section>

      {/* Nossa História */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Nossa história
            </h2>
            <div className="prose prose-lg max-w-none text-gray-600">
              <p className="leading-relaxed mb-4">
                O Conecta Saúde nasceu da observação de um problema recorrente em unidades de saúde públicas e privadas: 
                <strong className="text-gray-900"> as faltas em consultas e exames agendados</strong>. Esse fenômeno, 
                conhecido como no-show, gera desperdício de recursos, filas crescentes e frustração tanto para gestores 
                quanto para equipes e pacientes.
              </p>
              <p className="leading-relaxed mb-4">
                Percebemos que a tecnologia poderia ser uma aliada poderosa para resolver esse desafio. Com a popularização 
                do WhatsApp e a crescente digitalização da comunicação, vimos uma oportunidade de criar uma solução simples, 
                acessível e eficaz: <strong className="text-gray-900">confirmação e lembretes automáticos</strong> combinados 
                com <strong className="text-gray-900">gestão inteligente de agendamentos</strong>.
              </p>
              <p className="leading-relaxed">
                Desde o início, nosso foco tem sido criar uma ferramenta que seja fácil de usar, rápida de implementar e 
                que gere resultados reais. Hoje, o Conecta Saúde é uma plataforma completa que ajuda instituições de saúde 
                a reduzirem faltas, otimizarem recursos e melhorarem a experiência dos pacientes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Missão, Visão, Valores */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            {/* Missão */}
            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary-600">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Nossa Missão
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Reduzir faltas em agendamentos de saúde através de tecnologia acessível, contribuindo para uma gestão 
                mais eficiente e um atendimento de maior qualidade.
              </p>
            </div>

            {/* Visão */}
            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-secondary-600">
                <Eye className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Nossa Visão
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Ser referência nacional em soluções de comunicação e gestão de agendamentos para a saúde, impactando 
                milhões de pessoas com eficiência e humanização.
              </p>
            </div>

            {/* Valores */}
            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-pink-600">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Nossos Valores
              </h3>
              <ul className="text-left text-gray-600 space-y-2">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>Simplicidade e facilidade de uso</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>Compromisso com resultados</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>Transparência e ética</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>Inovação contínua</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>Respeito à privacidade</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Programa Nascer */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-4xl">
            <div className="card bg-gradient-to-br from-primary-50 via-white to-secondary-50 border-2 border-primary-200 p-8">
              <div className="flex flex-col items-center text-center lg:flex-row lg:text-left lg:items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-600">
                    <Award className="h-10 w-10 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Participante do Programa Nascer (SC)
                  </h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Temos orgulho de ser uma <strong>startup participante do Programa Nascer</strong>, iniciativa do 
                    Governo do Estado de Santa Catarina que identifica e apoia empresas inovadoras com alto potencial 
                    de crescimento e impacto social.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    O programa oferece mentoria, networking, capacitação e acesso a investidores para startups que 
                    desenvolvem soluções transformadoras em diversos setores. Para nós, significa validação da 
                    relevância da nossa proposta e apoio para crescermos de forma estruturada e sustentável.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Estamos comprometidos em levar tecnologia de qualidade para melhorar a saúde pública e privada 
                    em Santa Catarina e em todo o Brasil.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nosso Compromisso */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Nosso compromisso com você
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Resultados reais
              </h3>
              <p className="text-gray-600">
                Não prometemos milagres. Trabalhamos com transparência para entregar redução mensurável de faltas e 
                melhoria na gestão de agendamentos.
              </p>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Suporte próximo
              </h3>
              <p className="text-gray-600">
                Nossa equipe está sempre disponível para ajudar, tirar dúvidas, fazer ajustes e garantir que a solução 
                funcione perfeitamente na sua realidade.
              </p>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Evolução contínua
              </h3>
              <p className="text-gray-600">
                Ouvimos nossos clientes e evoluímos a plataforma constantemente, incorporando feedbacks e implementando 
                melhorias.
              </p>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Segurança e privacidade
              </h3>
              <p className="text-gray-600">
                Tratamos dados sensíveis de saúde com o máximo rigor, seguindo as melhores práticas de segurança e 
                conformidade com a LGPD.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <Users className="mx-auto h-16 w-16 text-white mb-6" />
            <h2 className="text-3xl font-bold text-white sm:text-4xl mb-4">
              Vamos conversar?
            </h2>
            <p className="text-xl text-primary-50 mb-8">
              Conte-nos sobre os desafios da sua instituição e veja como podemos ajudar
            </p>
            <Link
              href="/contato"
              className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-base font-semibold text-primary-600 shadow-lg hover:bg-gray-50 transition-colors"
            >
              Entrar em contato
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
