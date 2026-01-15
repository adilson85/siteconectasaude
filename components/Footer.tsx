import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Sobre */}
          <div>
            <div className="mb-4 flex items-center space-x-2">
              <Image
                src="/Logo_web-app-manifest-512x512.png"
                alt="Conecta Saúde"
                width={32}
                height={32}
                className="h-8 w-8"
              />
              <span className="text-lg font-bold text-white">
                Conecta Saúde
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Reduzindo faltas e aumentando a eficiência dos agendamentos na saúde através de tecnologia e comunicação inteligente.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Links Rápidos
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/solucao" className="hover:text-primary-400 transition-colors">
                  Solução
                </Link>
              </li>
              <li>
                <Link href="/prefeituras" className="hover:text-primary-400 transition-colors">
                  Para Prefeituras
                </Link>
              </li>
              <li>
                <Link href="/clinicas" className="hover:text-primary-400 transition-colors">
                  Para Clínicas
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="hover:text-primary-400 transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-primary-400 transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Legal
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacidade" className="hover:text-primary-400 transition-colors">
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link href="/termos" className="hover:text-primary-400 transition-colors">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <span className="text-xs">
                  Conformidade LGPD
                </span>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contato
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Mail className="h-5 w-5 text-primary-400 flex-shrink-0" />
                <a href="mailto:contato@conectasaude.com.br" className="hover:text-primary-400 transition-colors">
                  contato@conectasaude.com.br
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Phone className="h-5 w-5 text-primary-400 flex-shrink-0" />
                <span>Em breve</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-primary-400 flex-shrink-0" />
                <span>Santa Catarina, Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center justify-between space-y-4 text-sm md:flex-row md:space-y-0">
            <p>
              © {currentYear} Conecta Saúde. Todos os direitos reservados.
            </p>
            <p className="text-xs text-gray-400">
              Participante do Programa Nascer (SC)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
