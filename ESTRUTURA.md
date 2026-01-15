# 📂 Estrutura do Projeto - Conecta Saúde

## 🌳 Árvore de Arquivos

```
conecta-saude/
│
├── 📁 app/                          # Next.js App Router
│   ├── 📁 api/                      # API Routes
│   │   └── 📁 lead/
│   │       └── route.ts             # POST/GET - Endpoint de leads
│   │
│   ├── 📁 (páginas)/
│   │   ├── page.tsx                 # 🏠 Home
│   │   ├── layout.tsx               # Layout principal
│   │   ├── globals.css              # Estilos globais + Tailwind
│   │   │
│   │   ├── 📁 solucao/
│   │   │   └── page.tsx             # 🔧 Página Solução
│   │   │
│   │   ├── 📁 prefeituras/
│   │   │   └── page.tsx             # 🏛️ Página Prefeituras
│   │   │
│   │   ├── 📁 clinicas/
│   │   │   └── page.tsx             # 🏥 Página Clínicas
│   │   │
│   │   ├── 📁 sobre/
│   │   │   └── page.tsx             # ℹ️ Página Sobre
│   │   │
│   │   ├── 📁 contato/
│   │   │   └── page.tsx             # 📞 Página Contato
│   │   │
│   │   ├── 📁 privacidade/
│   │   │   └── page.tsx             # 🔒 Política de Privacidade
│   │   │
│   │   └── 📁 termos/
│   │       └── page.tsx             # 📜 Termos de Uso
│   │
│   ├── sitemap.ts                   # 🗺️ Sitemap XML automático
│   ├── robots.ts                    # 🤖 Robots.txt
│   ├── manifest.ts                  # 📱 PWA Manifest
│   └── favicon.ico                  # 🎨 Favicon (trocar!)
│
├── 📁 components/                   # Componentes React reutilizáveis
│   ├── Header.tsx                   # 📌 Cabeçalho fixo com navegação
│   ├── Footer.tsx                   # 🦶 Rodapé completo
│   ├── CTASection.tsx               # 📣 Seção de call-to-action
│   ├── FeatureGrid.tsx              # 🎯 Grid de recursos/features
│   ├── FAQAccordion.tsx             # ❓ Accordion de perguntas frequentes
│   ├── TestimonialCards.tsx         # 💬 Cards de depoimentos
│   └── ContactForm.tsx              # 📝 Formulário de contato reutilizável
│
├── 📁 lib/                          # Utilitários e helpers
│   ├── whatsapp.ts                  # 💬 Helper para links do WhatsApp
│   └── types.ts                     # 📋 TypeScript types/interfaces
│
├── 📁 public/                       # Arquivos estáticos
│   └── .gitkeep                     # (adicionar imagens, logos, etc aqui)
│
├── 📄 package.json                  # Dependências do projeto
├── 📄 tsconfig.json                 # Configuração TypeScript
├── 📄 tailwind.config.ts            # Configuração Tailwind (cores, etc)
├── 📄 postcss.config.mjs            # Configuração PostCSS
├── 📄 next.config.js                # Configuração Next.js
├── 📄 .gitignore                    # Arquivos ignorados pelo Git
├── 📄 .env.local.example            # Exemplo de variáveis de ambiente
│
├── 📖 README.md                     # Documentação principal
├── 📖 INSTRUCOES.md                 # Guia de instalação rápida
├── 📖 OBSERVACOES.md                # Observações importantes
└── 📖 ESTRUTURA.md                  # Este arquivo
```

## 📄 Arquivos Principais

### Configuração

| Arquivo | Descrição |
|---------|-----------|
| `package.json` | Dependências e scripts |
| `tsconfig.json` | Configuração TypeScript |
| `tailwind.config.ts` | **Cores e tema** |
| `next.config.js` | Configuração Next.js |
| `.env.local` | **WhatsApp e webhook** |

### Páginas (Rotas)

| Rota | Arquivo | Descrição |
|------|---------|-----------|
| `/` | `app/page.tsx` | Home completa |
| `/solucao` | `app/solucao/page.tsx` | Jornada e integrações |
| `/prefeituras` | `app/prefeituras/page.tsx` | Foco SUS |
| `/clinicas` | `app/clinicas/page.tsx` | Foco privado |
| `/sobre` | `app/sobre/page.tsx` | Institucional |
| `/contato` | `app/contato/page.tsx` | Formulário |
| `/privacidade` | `app/privacidade/page.tsx` | LGPD |
| `/termos` | `app/termos/page.tsx` | Legal |

### Componentes

| Componente | Onde é usado | Props principais |
|------------|--------------|------------------|
| `Header` | Layout (todas as páginas) | - |
| `Footer` | Layout (todas as páginas) | - |
| `CTASection` | Várias páginas | title, description, buttons |
| `FeatureGrid` | Home, Solução | features[], columns |
| `FAQAccordion` | Home | items[] |
| `TestimonialCards` | Home (placeholder) | testimonials[] |
| `ContactForm` | Home, Contato, Prefeituras, Clínicas | ctaText, defaultTipo |

### API

| Endpoint | Método | Descrição |
|----------|--------|-----------|
| `/api/lead` | POST | Receber lead do formulário |
| `/api/lead` | GET | Listar leads (dev only) |

### Helpers

| Arquivo | Função | Uso |
|---------|--------|-----|
| `lib/whatsapp.ts` | `getWhatsAppLink()` | Gerar link do WhatsApp |
| `lib/whatsapp.ts` | `getWhatsAppNumber()` | Obter número configurado |
| `lib/types.ts` | Interfaces | TypeScript types |

## 🎨 Onde Editar

### ✏️ Textos

| O que mudar | Onde está |
|-------------|-----------|
| Textos da Home | `app/page.tsx` |
| Textos das outras páginas | `app/[pagina]/page.tsx` |
| Textos do Header/Footer | `components/Header.tsx`, `components/Footer.tsx` |
| Perguntas do FAQ | `app/page.tsx` (array faqItems) |

### 🎨 Design

| O que mudar | Onde está |
|-------------|-----------|
| Cores primárias/secundárias | `tailwind.config.ts` |
| Estilos globais | `app/globals.css` |
| Layout padrão | `app/layout.tsx` |

### ⚙️ Configuração

| O que mudar | Onde está |
|-------------|-----------|
| Número do WhatsApp | `.env.local` |
| Webhook de leads | `.env.local` |
| Lógica de processamento de leads | `app/api/lead/route.ts` |
| Metadata (SEO) | Cada `page.tsx` (export metadata) |

### 📊 Formulários

| O que mudar | Onde está |
|-------------|-----------|
| Campos do formulário | `components/ContactForm.tsx` |
| Validações | `app/api/lead/route.ts` |
| Mensagens de sucesso/erro | `components/ContactForm.tsx` |

## 🚦 Fluxo de Dados

### Formulário → API → Webhook/Console

```
1. Usuário preenche formulário
   ↓
2. ContactForm.tsx valida campos no frontend
   ↓
3. POST /api/lead
   ↓
4. app/api/lead/route.ts valida no backend
   ↓
5. Salva em memória (temporário)
   ↓
6. Loga no console (sempre)
   ↓
7. Envia para webhook (se configurado)
   ↓
8. Retorna sucesso/erro para o frontend
   ↓
9. ContactForm.tsx mostra mensagem
```

## 📦 Dependências

### Principais

```json
{
  "next": "^14.2.0",           // Framework
  "react": "^18.3.0",          // UI Library
  "typescript": "^5.0.0",      // Type Safety
  "tailwindcss": "^3.4.0",     // Styling
  "lucide-react": "^0.446.0"   // Icons
}
```

### Dev

```json
{
  "@types/node": "^20.0.0",
  "@types/react": "^18.3.0",
  "autoprefixer": "^10.4.0",
  "postcss": "^8.4.0"
}
```

## 🔐 Variáveis de Ambiente

### `.env.local`

```env
# Frontend (NEXT_PUBLIC_ = disponível no browser)
NEXT_PUBLIC_WHATSAPP_NUMBER=5548999999999

# Backend (sem NEXT_PUBLIC_ = apenas no servidor)
LEAD_WEBHOOK_URL=https://seu-webhook.com
```

## 📱 Breakpoints (Responsividade)

| Tamanho | Classe Tailwind | Dispositivos |
|---------|----------------|--------------|
| < 640px | (padrão) | Mobile pequeno |
| ≥ 640px | `sm:` | Mobile grande |
| ≥ 768px | `md:` | Tablet |
| ≥ 1024px | `lg:` | Desktop |
| ≥ 1280px | `xl:` | Desktop grande |
| ≥ 1536px | `2xl:` | 4K |

## 🎯 Rotas Importantes

### Públicas
- Todas as páginas são públicas
- Sem autenticação necessária
- SEO otimizado para todas

### API (Proteger em produção!)
- `GET /api/lead` → Deve ter autenticação em produção
- `POST /api/lead` → OK público (com validação)

## 📊 Monitoramento

### Durante Desenvolvimento

```bash
# Ver leads no console
npm run dev

# Acessar lista de leads
curl http://localhost:3000/api/lead
```

### Em Produção

1. Configure webhook para receber leads em tempo real
2. Use serviço de log (Vercel Logs, Sentry, etc)
3. Configure alertas para erros na API

---

## 🔗 Links Úteis

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev)
- [Vercel Deploy](https://vercel.com)

---

**Estrutura limpa, organizada e escalável! 🚀**
