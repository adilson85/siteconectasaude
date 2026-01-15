# 🎨 Favicons do Conecta Saúde

Esta pasta contém todos os arquivos de favicon e ícones do site.

## 📁 Arquivos

### Favicons Principais
- **`logo.svg`** - Favicon em SVG (moderno, escalável)
- **`logo.ico`** - Favicon tradicional (compatibilidade)
- **`logo-96x96.png`** - Favicon PNG 96x96px

### Ícones Apple
- **`apple-touch-icon.png`** - Ícone para dispositivos Apple (180x180px)

### PWA / Web App Manifest
- **`Logo_web-app-manifest-192x192.png`** - Ícone PWA 192x192px
- **`Logo_web-app-manifest-512x512.png`** - Ícone PWA 512x512px
- **`site.webmanifest`** - Manifesto do PWA

## 🔧 Como Funciona

### Next.js 14 (App Router)
O Next.js 14 usa arquivos especiais na pasta `app/`:
- **`app/icon.tsx`** - Gera favicon dinamicamente (32x32px)
- **`app/apple-icon.tsx`** - Gera ícone Apple dinamicamente (180x180px)

### Fallback
Se os arquivos `.tsx` não existirem, o Next.js usa os arquivos estáticos da pasta `public/`:
- `logo.ico` ou `logo.svg`
- `apple-touch-icon.png`

## 🎨 Design da Logo

A logo oficial do Conecta Saúde usa:
- **Símbolo:** Cruz com círculos nas pontas (representando saúde e conexão)
- **Cores:** Azul escuro (#003865) e Teal/Verde-água (#14b8a6)
- **Tipografia:** "Conecta Saúde" em fonte limpa e moderna

## ✏️ Como Personalizar

### Opção 1: Substituir Arquivos Estáticos
1. Crie seus próprios favicons
2. Substitua os arquivos nesta pasta mantendo os nomes
3. Mantenha os tamanhos recomendados

### Opção 2: Editar os Geradores Dinâmicos
Edite os arquivos:
- `app/icon.tsx` - Para o favicon principal
- `app/apple-icon.tsx` - Para o ícone Apple

### Opção 3: Usar Logo Real
Se você tem uma logo, pode:
1. Converter para favicon usando ferramentas online
2. Substituir os arquivos aqui
3. Atualizar `app/icon.tsx` para usar a imagem

## 📏 Tamanhos Recomendados

- **logo.ico:** 16x16, 32x32, 48x48 (múltiplos tamanhos em um arquivo)
- **logo.svg:** Qualquer tamanho (escalável)
- **logo-96x96.png:** 96x96px
- **apple-touch-icon.png:** 180x180px
- **PWA 192x192:** 192x192px (Logo_web-app-manifest-192x192.png)
- **PWA 512x512:** 512x512px (Logo_web-app-manifest-512x512.png)

## 🛠️ Ferramentas Úteis

- [Favicon Generator](https://realfavicongenerator.net/) - Gera todos os formatos
- [Favicon.io](https://favicon.io/) - Cria favicons de texto/emoji
- [SVG to ICO](https://convertio.co/svg-ico/) - Converte SVG para ICO

## ✅ Checklist

- [ ] Favicon aparece na aba do navegador
- [ ] Favicon aparece nos favoritos
- [ ] Ícone Apple funciona no iOS
- [ ] PWA icons funcionam
- [ ] Todos os tamanhos estão corretos
- [ ] Cores estão adequadas (visíveis em fundos claros e escuros)
