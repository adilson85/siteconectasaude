# 🚀 Instruções de Instalação - Conecta Saúde

## ⚡ Início Rápido

### 1. Instalar Dependências

```bash
npm install
```

### 2. Configurar Variáveis de Ambiente

Abra o arquivo `.env.local.example` e copie para `.env.local`:

```bash
cp .env.local.example .env.local
```

**Edite o `.env.local` e configure:**

```env
# Obrigatório: Seu número de WhatsApp (formato: código país + DDD + número)
NEXT_PUBLIC_WHATSAPP_NUMBER=5548999999999

# Opcional: URL do webhook para receber leads (n8n, Zapier, etc)
# LEAD_WEBHOOK_URL=https://seu-webhook.com/endpoint
```

### 3. Executar em Desenvolvimento

```bash
npm run dev
```

Acesse: http://localhost:3000

## 📋 O que foi criado?

### ✅ Páginas Completas

- **/** - Home com todas as seções (hero, problema, como funciona, benefícios, recursos, FAQ, formulário)
- **/solucao** - Explicação detalhada da jornada e integrações
- **/prefeituras** - Página focada em gestão pública/SUS
- **/clinicas** - Página focada em clínicas privadas
- **/sobre** - História, missão, visão, valores, Programa Nascer
- **/contato** - Formulário completo de contato
- **/privacidade** - Política de Privacidade (LGPD)
- **/termos** - Termos de Uso

### ✅ Funcionalidades

- ✨ Design moderno e responsivo (mobile-first)
- 📱 Integração com WhatsApp (link direto)
- 📨 Formulário de contato funcional
- 🔌 API endpoint para receber leads
- 📊 Webhook opcional para integração com n8n/Zapier
- 🔍 SEO otimizado (metadata, sitemap, robots.txt)
- 🎨 Paleta de cores azul/teal + verde
- ♿ Acessibilidade
- 🔒 Conformidade LGPD

### ✅ Componentes Reutilizáveis

- `Header` - Cabeçalho fixo com navegação
- `Footer` - Rodapé completo
- `CTASection` - Seções de call-to-action
- `FeatureGrid` - Grid de recursos/funcionalidades
- `FAQAccordion` - Accordion de perguntas frequentes
- `TestimonialCards` - Cards de depoimentos
- `ContactForm` - Formulário reutilizável

## 🔧 Próximos Passos

### 1. Personalizar Número do WhatsApp

Edite `.env.local`:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=seu-numero-aqui
```

### 2. Configurar Webhook de Leads (Opcional)

Se você usa n8n, Zapier ou outro webhook:

```env
LEAD_WEBHOOK_URL=https://seu-webhook.com
```

Os leads serão enviados automaticamente para este endpoint.

### 3. Ver Leads Recebidos (Desenvolvimento)

Durante o desenvolvimento, você pode ver os leads:

- **Console:** Todos os leads são logados no terminal
- **API:** Acesse http://localhost:3000/api/lead para ver a lista

⚠️ **Em produção, proteja o endpoint GET com autenticação!**

### 4. Adicionar Favicon e Imagens

- Substitua `app/favicon.ico` pelo seu favicon real
- Adicione imagens em `public/` (logos, fotos, etc)
- Atualize as referências nas páginas se necessário

### 5. Conectar com Banco de Dados (Produção)

O endpoint atual salva leads em memória. Para produção, integre com:

- PostgreSQL (Supabase, Neon, etc)
- MongoDB (MongoDB Atlas)
- MySQL
- Ou use apenas o webhook para enviar direto para seu sistema

## 🚀 Deploy

### Vercel (Recomendado)

1. Crie conta no [Vercel](https://vercel.com)
2. Conecte seu repositório GitHub
3. Configure as variáveis de ambiente no painel do Vercel
4. Deploy automático!

### Outras Opções

- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Servidor próprio com PM2

## 📱 Testar Responsividade

- Mobile: Redimensione o navegador ou use DevTools (F12)
- Tablet: Teste em 768px
- Desktop: Teste em 1024px+

## 🎨 Personalizar Cores

Edite `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    // Sua cor primária
  },
  secondary: {
    // Sua cor secundária
  },
}
```

## ❓ Problemas Comuns

### Erro ao instalar dependências

```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Porta 3000 já em uso

```bash
# Rodar em outra porta
PORT=3001 npm run dev
```

### WhatsApp não funciona

Verifique se o número está no formato correto:
- ✅ `5548999999999` (código país + DDD + número)
- ❌ `48999999999` (faltando código do país)

## 📞 Suporte

Dúvidas? Entre em contato:
- E-mail: contato@conectasaude.com.br

---

**✅ Projeto pronto para uso!**

Basta instalar as dependências, configurar o WhatsApp e rodar o projeto.
