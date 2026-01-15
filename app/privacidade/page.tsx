import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description: 'Política de Privacidade do Conecta Saúde. Entenda como coletamos, usamos e protegemos seus dados.',
};

export default function PrivacidadePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 pt-24 pb-12">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center text-white">
            <h1 className="text-4xl font-bold">
              Política de Privacidade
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
            <div className="card mb-8 bg-primary-50 border-primary-200">
              <p className="text-gray-700 mb-0">
                <strong>Conecta Saúde</strong> ("nós", "nosso" ou "nos") está comprometido em proteger sua privacidade e 
                em estar em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018). Esta política 
                explica como coletamos, usamos, armazenamos e protegemos seus dados pessoais.
              </p>
            </div>

            <h2 id="dados-coletados">1. Dados que coletamos</h2>
            <p>
              Coletamos diferentes tipos de dados dependendo da sua interação com nossa plataforma:
            </p>

            <h3>1.1. Dados fornecidos por você (titular)</h3>
            <ul>
              <li><strong>Visitantes do site:</strong> nome, e-mail, telefone, cargo, instituição, cidade/UF e mensagens enviadas através dos formulários de contato.</li>
              <li><strong>Clientes (instituições):</strong> dados cadastrais da instituição, dados dos usuários autorizados, informações de agendamentos.</li>
            </ul>

            <h3>1.2. Dados coletados automaticamente</h3>
            <ul>
              <li>Endereço IP, tipo de navegador, sistema operacional, páginas visitadas e tempo de permanência no site.</li>
              <li>Cookies e tecnologias similares para melhorar a experiência do usuário.</li>
            </ul>

            <h3>1.3. Dados de pacientes (processados por nossos clientes)</h3>
            <p>
              Quando uma instituição de saúde utiliza nossa plataforma, ela nos fornece dados de seus pacientes para fins de 
              confirmação de agendamentos. Esses dados incluem:
            </p>
            <ul>
              <li>Nome, telefone (WhatsApp), data e horário da consulta/exame, profissional de saúde, unidade de atendimento.</li>
            </ul>
            <p>
              <strong>Importante:</strong> Nesse contexto, somos <strong>operadores de dados</strong> e a instituição de saúde 
              é a <strong>controladora</strong>, conforme definido pela LGPD.
            </p>

            <h2 id="finalidade">2. Finalidade do tratamento</h2>
            <p>Utilizamos seus dados para:</p>
            <ul>
              <li><strong>Visitantes do site:</strong> responder solicitações, agendar demonstrações, enviar informações sobre a solução.</li>
              <li><strong>Clientes:</strong> fornecer a plataforma, processar agendamentos, enviar mensagens de confirmação e lembretes, gerar relatórios.</li>
              <li><strong>Pacientes (através de nossos clientes):</strong> enviar confirmações e lembretes de consultas/exames, processar remarcações e cancelamentos.</li>
              <li><strong>Todos:</strong> cumprir obrigações legais, melhorar nossos serviços, garantir a segurança da plataforma.</li>
            </ul>

            <h2 id="base-legal">3. Base legal (LGPD)</h2>
            <p>O tratamento de dados é realizado com base nas seguintes hipóteses legais:</p>
            <ul>
              <li><strong>Consentimento:</strong> quando você preenche formulários e aceita nossa política.</li>
              <li><strong>Execução de contrato:</strong> para prestar os serviços contratados por instituições clientes.</li>
              <li><strong>Legítimo interesse:</strong> para melhorar a experiência do usuário e a segurança da plataforma.</li>
              <li><strong>Cumprimento de obrigação legal:</strong> quando exigido por lei.</li>
            </ul>

            <h2 id="compartilhamento">4. Compartilhamento de dados</h2>
            <p>
              Não vendemos seus dados. Compartilhamos informações apenas nas seguintes situações:
            </p>
            <ul>
              <li><strong>Prestadores de serviço:</strong> empresas que nos auxiliam na operação da plataforma (hospedagem, envio de mensagens via WhatsApp/SMS), sempre sob contrato de confidencialidade.</li>
              <li><strong>Instituições clientes:</strong> quando você é um paciente, seus dados de confirmação/remarcação são compartilhados com a instituição de saúde que agendou sua consulta.</li>
              <li><strong>Obrigações legais:</strong> quando exigido por lei ou ordem judicial.</li>
            </ul>

            <h2 id="armazenamento">5. Armazenamento e segurança</h2>
            <p>
              Adotamos medidas técnicas e organizacionais para proteger seus dados:
            </p>
            <ul>
              <li>Criptografia de dados em trânsito (HTTPS/TLS) e em repouso.</li>
              <li>Infraestrutura em nuvem com certificações de segurança.</li>
              <li>Controle de acesso restrito aos dados, apenas para colaboradores autorizados.</li>
              <li>Backup regular e redundância de dados.</li>
              <li>Monitoramento contínuo de segurança e auditoria de acessos.</li>
            </ul>
            <p>
              <strong>Localização:</strong> Seus dados são armazenados em servidores localizados no Brasil.
            </p>
            <p>
              <strong>Retenção:</strong> Mantemos seus dados pelo tempo necessário para cumprir as finalidades descritas ou conforme exigido por lei.
            </p>

            <h2 id="direitos">6. Seus direitos (titular de dados)</h2>
            <p>
              De acordo com a LGPD, você tem direito a:
            </p>
            <ul>
              <li><strong>Confirmação e acesso:</strong> saber se tratamos seus dados e acessar suas informações.</li>
              <li><strong>Correção:</strong> solicitar correção de dados incompletos, inexatos ou desatualizados.</li>
              <li><strong>Anonimização, bloqueio ou eliminação:</strong> de dados desnecessários ou tratados em desconformidade.</li>
              <li><strong>Portabilidade:</strong> solicitar seus dados em formato estruturado e interoperável.</li>
              <li><strong>Eliminação:</strong> dos dados tratados com seu consentimento (exceto quando houver outra base legal).</li>
              <li><strong>Informação:</strong> sobre o compartilhamento de seus dados.</li>
              <li><strong>Revogação do consentimento:</strong> a qualquer momento, quando o tratamento for baseado em consentimento.</li>
            </ul>
            <p>
              Para exercer seus direitos, entre em contato conosco através do e-mail:{' '}
              <a href="mailto:privacidade@conectasaude.com.br" className="text-primary-600 hover:underline">
                privacidade@conectasaude.com.br
              </a>
            </p>

            <h2 id="cookies">7. Cookies</h2>
            <p>
              Utilizamos cookies essenciais para o funcionamento do site e cookies analíticos para entender como os 
              visitantes interagem com nossa plataforma. Você pode gerenciar as preferências de cookies através das 
              configurações do seu navegador.
            </p>

            <h2 id="menores">8. Dados de menores de idade</h2>
            <p>
              Nosso site não é direcionado a menores de 18 anos. Quando um paciente menor é atendido por uma instituição 
              cliente, o tratamento de seus dados é de responsabilidade da instituição (controladora), que deve obter 
              consentimento dos pais ou responsáveis.
            </p>

            <h2 id="alteracoes">9. Alterações nesta política</h2>
            <p>
              Podemos atualizar esta Política de Privacidade periodicamente. A data da última atualização será sempre 
              indicada no topo da página. Recomendamos que você revise esta política regularmente.
            </p>

            <h2 id="controlador">10. Controlador e encarregado (DPO)</h2>
            <p>
              O controlador de dados responsável pelo tratamento de dados pessoais descrito nesta política é:
            </p>
            <p>
              <strong>Conecta Saúde</strong><br />
              E-mail: <a href="mailto:contato@conectasaude.com.br" className="text-primary-600 hover:underline">contato@conectasaude.com.br</a><br />
            </p>
            <p>
              Para questões específicas sobre proteção de dados, entre em contato com nosso Encarregado de Dados (DPO):
            </p>
            <p>
              E-mail: <a href="mailto:privacidade@conectasaude.com.br" className="text-primary-600 hover:underline">privacidade@conectasaude.com.br</a>
            </p>

            <h2 id="contato">11. Contato</h2>
            <p>
              Se você tiver dúvidas sobre esta Política de Privacidade ou sobre o tratamento de seus dados pessoais, 
              entre em contato conosco:
            </p>
            <ul className="list-none">
              <li>E-mail: <a href="mailto:privacidade@conectasaude.com.br" className="text-primary-600 hover:underline">privacidade@conectasaude.com.br</a></li>
              <li>Página de contato: <Link href="/contato" className="text-primary-600 hover:underline">/contato</Link></li>
            </ul>

            <div className="card bg-gray-50 mt-12">
              <p className="mb-0">
                <strong>Última atualização:</strong> Janeiro de 2026<br />
                <strong>Vigência:</strong> Esta política está em vigor desde sua publicação.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
