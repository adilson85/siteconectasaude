# Conecta Saúde - Site Institucional

Site institucional da healthtech Conecta Saúde, desenvolvido com Next.js 14, TypeScript e TailwindCSS.

## 🚀 Stack Tecnológica

- **Framework:** Next.js 14+ (App Router)
- **Linguagem:** TypeScript
- **Estilização:** TailwindCSS
- **Ícones:** lucide-react
- **Deploy:** Pronto para Vercel

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Criar arquivo de variáveis de ambiente
cp .env.local.example .env.local
```

## ⚙️ Configuração

Edite o arquivo `.env.local` com suas configurações:

```env
# WhatsApp (obrigatório)
NEXT_PUBLIC_WHATSAPP_NUMBER=5599999999999

# Webhook para leads (opcional)
LEAD_WEBHOOK_URL=https://seu-webhook-url.com
```

## 🏃 Executando o Projeto

```bash
# Modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Executar build de produção
npm start
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## 📁 Estrutura do Projeto

```
conecta-saude/
├── app/                    # App Router do Next.js
│   ├── api/               # API Routes
│   │   └── lead/         # Endpoint de leads
│   ├── (pages)/          # Páginas do site
│   ├── globals.css       # Estilos globais
│   └── layout.tsx        # Layout principal
├── components/            # Componentes React reutilizáveis
├── lib/                  # Utilitários e helpers
├── public/               # Arquivos estáticos
└── README.md
```

## 📄 Páginas Disponíveis

- `/` - Home (página principal)
- `/solucao` - Explicação detalhada da solução
- `/prefeituras` - Página focada em SUS/prefeituras
- `/clinicas` - Página focada em clínicas privadas
- `/sobre` - Sobre a empresa
- `/contato` - Formulário de contato
- `/privacidade` - Política de Privacidade (LGPD)
- `/termos` - Termos de Uso

## 🔗 API Endpoints

### POST /api/lead

Endpoint para receber leads do formulário de contato.

**Body (JSON):**
```json
{
  "nome": "João Silva",
  "cargo": "Secretário de Saúde",
  "instituicao": "Prefeitura de Exemplo",
  "cidade": "Exemplo/SC",
  "email": "joao@exemplo.gov.br",
  "whatsapp": "(48) 99999-9999",
  "tipo": "Prefeitura",
  "mensagem": "Mensagem opcional"
}
```

**Resposta (sucesso):**
```json
{
  "success": true,
  "message": "Lead recebido com sucesso! Entraremos em contato em breve.",
  "data": {
    "id": 1,
    "timestamp": "2026-01-14T10:30:00.000Z"
  }
}
```

### GET /api/lead

Endpoint para listar leads (apenas para desenvolvimento/debug).

⚠️ **Em produção, proteja este endpoint com autenticação!**

## 🎨 Personalização

### Cores

As cores da marca podem ser ajustadas em `tailwind.config.ts`:

```typescript
colors: {
  primary: { /* Azul/Teal */ },
  secondary: { /* Verde */ },
}
```

### Número do WhatsApp

Configure no arquivo `.env.local`:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=5548999999999
```

### Webhook de Leads

Para integrar com n8n, Zapier ou outro webhook:

```env
LEAD_WEBHOOK_URL=https://seu-webhook.com/endpoint
```

Os leads serão enviados automaticamente para este endpoint quando configurado.

## 🔒 Segurança e LGPD

- Todos os formulários incluem aviso sobre Política de Privacidade
- Dados são validados no backend
- Armazenamento inicial em memória (substituir por banco em produção)
- Opção de integração com webhook para processamento externo
- Páginas de Privacidade e Termos completas

## 📱 Responsividade

O site é 100% responsivo (mobile-first):
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚀 Deploy

### Vercel (Recomendado)

1. Faça push do código para GitHub
2. Importe o projeto no Vercel
3. Configure as variáveis de ambiente
4. Deploy automático!

### Outras Plataformas

O projeto é compatível com qualquer plataforma que suporte Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Etc.

## 📊 SEO

- Metadata configurado em todas as páginas
- Sitemap.xml automático
- Robots.txt configurado
- OpenGraph tags
- Estrutura semântica HTML5

## 🛠️ Próximos Passos

- [ ] Adicionar favicon personalizado
- [ ] Adicionar imagens reais
- [ ] Conectar com banco de dados para leads
- [ ] Implementar autenticação para área administrativa
- [ ] Adicionar Google Analytics / Tag Manager
- [ ] Implementar testes automatizados

## 📞 Suporte

Para dúvidas ou problemas:
- E-mail: contato@conectasaude.com.br

## 📝 Licença

© 2026 Conecta Saúde. Todos os direitos reservados.
