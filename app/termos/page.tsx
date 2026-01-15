import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description: 'Termos de Uso do Conecta Saúde. Leia as condições de uso do nosso site e serviços.',
};

export default function TermosPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 pt-24 pb-12">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center text-white">
            <h1 className="text-4xl font-bold">
              Termos de Uso
            </h1>
            <p className="mt-4 text-lg text-gray-300">
              Última atualização: Janeiro de 2026
            </p>
          </div>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mx-auto max-w-4xl prose prose-lg">
            <div className="card mb-8 bg-blue-50 border-blue-200">
              <p className="text-gray-700 mb-0">
                Bem-vindo ao <strong>Conecta Saúde</strong>. Ao acessar e usar nosso site e serviços, você concorda com 
                estes Termos de Uso. Se você não concordar com algum dos termos, por favor, não utilize nossos serviços.
              </p>
            </div>

            <h2 id="definicoes">1. Definições</h2>
            <ul>
              <li><strong>Conecta Saúde, "nós", "nosso" ou "nos":</strong> refere-se à plataforma e à empresa operadora.</li>
              <li><strong>Usuário ou "você":</strong> qualquer pessoa que acessa nosso site ou utiliza nossos serviços.</li>
              <li><strong>Cliente:</strong> instituição de saúde (prefeitura, clínica, consultório, hospital) que contrata nossos serviços.</li>
              <li><strong>Plataforma:</strong> o sistema Conecta Saúde, incluindo site, painel administrativo e funcionalidades.</li>
              <li><strong>Serviços:</strong> confirmação automática de agendamentos, lembretes, remarcação, relatórios e gestão de faltas.</li>
            </ul>

            <h2 id="aceitacao">2. Aceitação dos termos</h2>
            <p>
              Ao acessar ou usar o site <strong>conectasaude.com.br</strong> e a plataforma Conecta Saúde, você declara 
              que leu, compreendeu e concorda em cumprir estes Termos de Uso e nossa{' '}
              <Link href="/privacidade" className="text-primary-600 hover:underline">Política de Privacidade</Link>.
            </p>
            <p>
              Se você está usando a plataforma em nome de uma organização, você declara ter autoridade para vincular essa 
              organização a estes termos.
            </p>

            <h2 id="descricao">3. Descrição dos serviços</h2>
            <p>
              O Conecta Saúde oferece uma plataforma de gestão de agendamentos para instituições de saúde, incluindo:
            </p>
            <ul>
              <li>Envio automatizado de mensagens de confirmação por WhatsApp e SMS</li>
              <li>Lembretes inteligentes para pacientes</li>
              <li>Gestão de remarcações e cancelamentos</li>
              <li>Fila de reposição automática</li>
              <li>Painel de indicadores e relatórios</li>
              <li>Integração com sistemas de agendamento existentes</li>
            </ul>
            <p>
              <strong>Importante:</strong> Nossos serviços são voltados para <strong>instituições de saúde</strong> 
              (B2B) e não para pacientes individuais (B2C).
            </p>

            <h2 id="cadastro">4. Cadastro e conta de usuário</h2>
            <p>
              Para utilizar a plataforma, o Cliente deve criar uma conta fornecendo informações verdadeiras, precisas e 
              completas. O Cliente é responsável por:
            </p>
            <ul>
              <li>Manter a confidencialidade de suas credenciais de acesso</li>
              <li>Todas as atividades realizadas em sua conta</li>
              <li>Notificar-nos imediatamente sobre qualquer uso não autorizado</li>
            </ul>

            <h2 id="uso-permitido">5. Uso permitido</h2>
            <p>
              Você concorda em usar a plataforma apenas para fins legítimos e de acordo com estes Termos. É proibido:
            </p>
            <ul>
              <li>Usar a plataforma para qualquer finalidade ilegal ou não autorizada</li>
              <li>Enviar mensagens não solicitadas (spam) ou conteúdo enganoso</li>
              <li>Tentar acessar áreas não autorizadas da plataforma</li>
              <li>Interferir no funcionamento normal dos serviços</li>
              <li>Copiar, modificar, distribuir ou criar trabalhos derivados da plataforma</li>
              <li>Fazer engenharia reversa ou tentar extrair o código-fonte</li>
              <li>Usar a plataforma para fins de benchmarking ou desenvolvimento de produtos concorrentes</li>
            </ul>

            <h2 id="responsabilidades">6. Responsabilidades do Cliente</h2>
            <p>
              O Cliente, ao utilizar nossos serviços, é responsável por:
            </p>
            <ul>
              <li><strong>Conformidade legal:</strong> garantir que possui base legal (LGPD) para tratamento de dados dos pacientes</li>
              <li><strong>Consentimento:</strong> obter consentimento dos pacientes para receber mensagens via WhatsApp/SMS quando aplicável</li>
              <li><strong>Qualidade dos dados:</strong> fornecer dados corretos e atualizados de agendamentos e pacientes</li>
              <li><strong>Comunicação clara:</strong> informar pacientes sobre o uso da plataforma Conecta Saúde</li>
              <li><strong>Uso adequado:</strong> utilizar a plataforma conforme orientações e boas práticas</li>
            </ul>

            <h2 id="propriedade">7. Propriedade intelectual</h2>
            <p>
              Todo o conteúdo do site e da plataforma, incluindo textos, gráficos, logotipos, ícones, imagens, áudio, 
              vídeo, software e código, é de propriedade exclusiva do Conecta Saúde ou de seus licenciadores e está 
              protegido por leis de direitos autorais e propriedade intelectual.
            </p>
            <p>
              A licença de uso concedida ao Cliente é limitada, não exclusiva, intransferível e revogável, válida apenas 
              durante a vigência do contrato.
            </p>

            <h2 id="disponibilidade">8. Disponibilidade e suporte</h2>
            <p>
              Embora nos esforcemos para manter a plataforma disponível 24/7, não garantimos disponibilidade ininterrupta. 
              Poderemos realizar manutenções programadas, que serão comunicadas com antecedência quando possível.
            </p>
            <p>
              Não nos responsabilizamos por interrupções causadas por:
            </p>
            <ul>
              <li>Falhas de terceiros (operadoras de telefonia, provedores de internet, WhatsApp/Meta)</li>
              <li>Eventos de força maior</li>
              <li>Ações ou omissões do Cliente</li>
            </ul>

            <h2 id="privacidade">9. Privacidade e proteção de dados</h2>
            <p>
              O tratamento de dados pessoais está detalhado em nossa{' '}
              <Link href="/privacidade" className="text-primary-600 hover:underline">Política de Privacidade</Link>, 
              que é parte integrante destes Termos de Uso.
            </p>
            <p>
              Estamos comprometidos com a conformidade à LGPD e à proteção dos dados dos usuários e pacientes.
            </p>

            <h2 id="limitacao">10. Limitação de responsabilidade</h2>
            <p>
              Na extensão máxima permitida por lei, o Conecta Saúde não será responsável por:
            </p>
            <ul>
              <li>Danos indiretos, incidentais, consequenciais ou punitivos</li>
              <li>Perda de lucros, receita, dados ou oportunidades de negócio</li>
              <li>Falhas de comunicação causadas por operadoras ou plataformas de terceiros (WhatsApp, SMS)</li>
              <li>Decisões clínicas ou administrativas tomadas com base nos dados fornecidos pela plataforma</li>
              <li>Uso inadequado da plataforma pelo Cliente ou seus usuários</li>
            </ul>
            <p>
              <strong>A plataforma é uma ferramenta de gestão e comunicação.</strong> A responsabilidade pela prestação 
              do serviço de saúde e pela relação com o paciente permanece exclusivamente com a instituição Cliente.
            </p>

            <h2 id="indenizacao">11. Indenização</h2>
            <p>
              O Cliente concorda em indenizar, defender e isentar o Conecta Saúde de qualquer reclamação, dano, perda, 
              responsabilidade ou despesa (incluindo honorários advocatícios) decorrentes de:
            </p>
            <ul>
              <li>Violação destes Termos de Uso</li>
              <li>Violação de direitos de terceiros, incluindo direitos de privacidade</li>
              <li>Uso inadequado da plataforma</li>
              <li>Informações incorretas ou desatualizadas fornecidas pelo Cliente</li>
            </ul>

            <h2 id="alteracoes-termos">12. Alterações nos Termos</h2>
            <p>
              Reservamo-nos o direito de modificar estes Termos de Uso a qualquer momento. Alterações significativas 
              serão comunicadas aos Clientes por e-mail ou através da plataforma.
            </p>
            <p>
              O uso continuado da plataforma após a publicação de alterações constitui aceitação dos novos termos.
            </p>

            <h2 id="rescisao">13. Rescisão</h2>
            <p>
              Podemos suspender ou encerrar sua conta e acesso à plataforma a qualquer momento, sem aviso prévio, em caso de:
            </p>
            <ul>
              <li>Violação destes Termos de Uso</li>
              <li>Uso fraudulento ou abusivo da plataforma</li>
              <li>Inadimplência de pagamento (quando aplicável)</li>
              <li>Solicitação do Cliente</li>
            </ul>
            <p>
              O Cliente pode cancelar sua conta a qualquer momento entrando em contato conosco. Após o cancelamento, 
              os dados serão tratados conforme nossa Política de Privacidade.
            </p>

            <h2 id="legislacao">14. Lei aplicável e foro</h2>
            <p>
              Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil.
            </p>
            <p>
              Fica eleito o foro da comarca de Santa Catarina, Brasil, para dirimir quaisquer controvérsias decorrentes 
              destes Termos, renunciando as partes a qualquer outro, por mais privilegiado que seja.
            </p>

            <h2 id="disposicoes">15. Disposições gerais</h2>
            <ul>
              <li><strong>Integralidade:</strong> Estes Termos, juntamente com a Política de Privacidade, constituem o acordo integral entre você e o Conecta Saúde.</li>
              <li><strong>Divisibilidade:</strong> Se qualquer disposição destes Termos for considerada inválida, as demais disposições permanecerão em vigor.</li>
              <li><strong>Renúncia:</strong> A não aplicação de qualquer direito sob estes Termos não constitui renúncia a esse direito.</li>
              <li><strong>Cessão:</strong> Você não pode ceder ou transferir estes Termos sem nossa autorização prévia por escrito.</li>
            </ul>

            <h2 id="contato-termos">16. Contato</h2>
            <p>
              Se você tiver dúvidas sobre estes Termos de Uso, entre em contato conosco:
            </p>
            <ul className="list-none">
              <li>E-mail: <a href="mailto:contato@conectasaude.com.br" className="text-primary-600 hover:underline">contato@conectasaude.com.br</a></li>
              <li>Página de contato: <Link href="/contato" className="text-primary-600 hover:underline">/contato</Link></li>
            </ul>

            <div className="card bg-gray-50 mt-12">
              <p className="mb-0">
                <strong>Última atualização:</strong> Janeiro de 2026<br />
                <strong>Vigência:</strong> Estes termos estão em vigor desde sua publicação.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
