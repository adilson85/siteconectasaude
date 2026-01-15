# 🚀 Deploy no Netlify - Conecta Saúde

Guia completo para publicar o site no Netlify.

## 📋 Pré-requisitos

1. Conta no [Netlify](https://www.netlify.com) (gratuita)
2. Código no GitHub, GitLab ou Bitbucket (recomendado)
3. Ou arquivo ZIP do projeto

## 🔧 Configuração Criada

Os seguintes arquivos foram criados para facilitar o deploy:

- **`netlify.toml`** - Configuração do Netlify com plugin Next.js
- **`next.config.js`** - Configuração padrão do Next.js

## 🚀 Método 1: Deploy via GitHub (Recomendado)

### Passo 1: Push para GitHub

```bash
# Se ainda não tem repositório
git init
git add .
git commit -m "Initial commit - Conecta Saúde"
git branch -M main
git remote add origin https://github.com/seu-usuario/conecta-saude.git
git push -u origin main
```

### Passo 2: Conectar no Netlify

1. Acesse [app.netlify.com](https://app.netlify.com)
2. Clique em **"Add new site"** → **"Import an existing project"**
3. Escolha **GitHub** e autorize o acesso
4. Selecione o repositório `conecta-saude`
5. Configure:
   - **Build command:** `npm run build` (já configurado no netlify.toml)
   - **Publish directory:** `.next` (já configurado no netlify.toml)
6. Clique em **"Deploy site"**

### Passo 3: Configurar Variáveis de Ambiente

No painel do Netlify:

1. Vá em **Site settings** → **Environment variables**
2. Adicione:
   ```
   NEXT_PUBLIC_WHATSAPP_NUMBER=5548999999999
   LEAD_WEBHOOK_URL=https://seu-webhook.com (opcional)
   ```
3. Clique em **"Save"**
4. Vá em **Deploys** → **Trigger deploy** → **Clear cache and deploy site**

## 🚀 Método 2: Deploy via Drag & Drop

### Passo 1: Build Local

```bash
npm run build
```

### Passo 2: Fazer Deploy

1. Acesse [app.netlify.com](https://app.netlify.com)
2. Arraste a pasta `.next` para a área de deploy
3. Aguarde o deploy completar

⚠️ **Nota:** Este método não suporta variáveis de ambiente facilmente. Use o Método 1.

## 🚀 Método 3: Netlify CLI

### Instalar CLI

```bash
npm install -g netlify-cli
```

### Login

```bash
netlify login
```

### Deploy

```bash
# Build
npm run build

# Deploy
netlify deploy --prod
```

## ⚙️ Configurações Importantes

### Variáveis de Ambiente

Configure no painel do Netlify:

```
NEXT_PUBLIC_WHATSAPP_NUMBER=5548999999999
LEAD_WEBHOOK_URL=https://seu-webhook.com
```

### Build Settings

O arquivo `netlify.toml` já está configurado:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### Plugin Next.js

O plugin `@netlify/plugin-nextjs` é instalado automaticamente pelo Netlify e gerencia:
- Server-side rendering (SSR)
- API Routes
- Image optimization
- Redirecionamentos automáticos

## 🔍 Verificações Pós-Deploy

### ✅ Checklist

- [ ] Site está acessível
- [ ] Todas as páginas carregam corretamente
- [ ] Formulários funcionam
- [ ] WhatsApp link funciona (verificar número)
- [ ] Favicon aparece
- [ ] Logo aparece no header e footer
- [ ] CSS/Tailwind está carregando
- [ ] API `/api/lead` funciona
- [ ] Sitemap.xml acessível: `https://seu-site.netlify.app/sitemap.xml`
- [ ] Robots.txt acessível: `https://seu-site.netlify.app/robots.txt`

## 🌐 Domínio Personalizado

### Adicionar Domínio

1. No painel do Netlify: **Site settings** → **Domain management**
2. Clique em **"Add custom domain"**
3. Digite seu domínio (ex: `conectasaude.com.br`)
4. Siga as instruções de DNS

### DNS

Configure os registros DNS no seu provedor:

```
Tipo: A
Nome: @
Valor: 75.2.60.5

Tipo: CNAME
Nome: www
Valor: seu-site.netlify.app
```

## 🔄 Deploy Automático

Com GitHub conectado, cada `git push` gera um deploy automático:

```bash
git add .
git commit -m "Atualização"
git push
```

O Netlify detecta e faz deploy automaticamente!

## 🐛 Troubleshooting

### Erro: "Build failed"

**Solução:**
- Verifique se todas as dependências estão no `package.json`
- Verifique os logs de build no Netlify
- Teste o build local: `npm run build`

### CSS não carrega

**Solução:**
- Limpe o cache: **Deploys** → **Trigger deploy** → **Clear cache**
- Verifique se `tailwind.config.ts` está correto

### Variáveis de ambiente não funcionam

**Solução:**
- Verifique se começam com `NEXT_PUBLIC_` (para frontend)
- Faça redeploy após adicionar variáveis
- Limpe cache e faça novo deploy

### API não funciona

**Solução:**
- Verifique se o Netlify está usando o plugin Next.js
- Verifique os logs de função no Netlify
- Teste localmente primeiro

## 📊 Analytics e Monitoramento

### Netlify Analytics

1. **Site settings** → **Analytics**
2. Ative o Netlify Analytics (plano pago) ou use Google Analytics

### Google Analytics

Adicione no `app/layout.tsx`:

```tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
```

## 🔒 HTTPS

O Netlify fornece HTTPS automático para todos os sites!

## 📝 Próximos Passos

1. ✅ Configure variáveis de ambiente
2. ✅ Teste todas as funcionalidades
3. ✅ Adicione domínio personalizado
4. ✅ Configure Google Analytics (opcional)
5. ✅ Configure webhook de leads (opcional)

## 🆘 Suporte

- [Documentação Netlify](https://docs.netlify.com/)
- [Next.js no Netlify](https://docs.netlify.com/integrations/frameworks/next-js/)
- [Netlify Support](https://www.netlify.com/support/)

---

**🎉 Seu site está pronto para o mundo!**
