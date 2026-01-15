# 🎨 Como Trocar a Logo do Conecta Saúde

## 📍 Onde a Logo Aparece

A logo aparece em **2 lugares**:
1. **Header** (cabeçalho fixo) - `components/Header.tsx`
2. **Footer** (rodapé) - `components/Footer.tsx`

## 🖼️ Passo 1: Adicionar a Imagem da Logo

1. Coloque sua logo na pasta `public/`:
   ```
   public/logo.png        (ou .svg, .jpg, .webp)
   ```

   **Recomendações:**
   - Formato: **PNG** (transparente) ou **SVG** (melhor qualidade)
   - Tamanho: **200x60px** (ou proporção similar)
   - Fundo: **Transparente** (recomendado)

## 🔧 Passo 2: Atualizar o Header

Edite o arquivo `components/Header.tsx`:

### ❌ Código Atual (linhas 23-30):
```tsx
<Link href="/" className="flex items-center space-x-2">
  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-700">
    <span className="text-xl font-bold text-white">CS</span>
  </div>
  <span className="text-xl font-bold text-gray-900">
    Conecta <span className="text-primary-600">Saúde</span>
  </span>
</Link>
```

### ✅ Código Novo (com imagem):
```tsx
<Link href="/" className="flex items-center space-x-2">
  <Image
    src="/logo.png"
    alt="Conecta Saúde"
    width={120}
    height={40}
    className="h-10 w-auto"
    priority
  />
</Link>
```

**OU se quiser manter o texto também:**
```tsx
<Link href="/" className="flex items-center space-x-2">
  <Image
    src="/logo.png"
    alt="Conecta Saúde"
    width={40}
    height={40}
    className="h-10 w-10"
    priority
  />
  <span className="text-xl font-bold text-gray-900">
    Conecta <span className="text-primary-600">Saúde</span>
  </span>
</Link>
```

**Importante:** Adicione o import no topo do arquivo:
```tsx
import Image from 'next/image';
```

## 🔧 Passo 3: Atualizar o Footer

Edite o arquivo `components/Footer.tsx`:

### ❌ Código Atual (linhas 13-20):
```tsx
<div className="mb-4 flex items-center space-x-2">
  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-700">
    <span className="text-sm font-bold text-white">CS</span>
  </div>
  <span className="text-lg font-bold text-white">
    Conecta Saúde
  </span>
</div>
```

### ✅ Código Novo (com imagem):
```tsx
<div className="mb-4 flex items-center space-x-2">
  <Image
    src="/logo.png"
    alt="Conecta Saúde"
    width={100}
    height={33}
    className="h-8 w-auto brightness-0 invert"
  />
</div>
```

**Nota:** O `brightness-0 invert` deixa a logo branca no footer (fundo escuro). Se sua logo já for branca, remova essas classes.

**Importante:** Adicione o import no topo do arquivo:
```tsx
import Image from 'next/image';
```

## 📝 Exemplo Completo

### Header.tsx (versão simplificada - só logo):
```tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  // ... resto do código ...

  return (
    <header className="fixed top-0 z-50 w-full bg-white/95 backdrop-blur-sm shadow-sm">
      <nav className="container-custom">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="Conecta Saúde"
              width={120}
              height={40}
              className="h-10 w-auto"
              priority
            />
          </Link>
          {/* ... resto do código ... */}
        </div>
      </nav>
    </header>
  );
}
```

### Footer.tsx (versão simplificada):
```tsx
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Sobre */}
          <div>
            <div className="mb-4 flex items-center space-x-2">
              <Image
                src="/logo.png"
                alt="Conecta Saúde"
                width={100}
                height={33}
                className="h-8 w-auto brightness-0 invert"
              />
            </div>
            {/* ... resto do código ... */}
          </div>
          {/* ... resto do código ... */}
        </div>
      </div>
    </footer>
  );
}
```

## 🎨 Opções de Estilo

### Logo com texto (Header):
```tsx
<Link href="/" className="flex items-center space-x-3">
  <Image
    src="/logo.png"
    alt="Conecta Saúde"
    width={40}
    height={40}
    className="h-10 w-10"
    priority
  />
  <span className="text-xl font-bold text-gray-900">
    Conecta <span className="text-primary-600">Saúde</span>
  </span>
</Link>
```

### Logo apenas (Header):
```tsx
<Link href="/" className="flex items-center">
  <Image
    src="/logo.png"
    alt="Conecta Saúde"
    width={150}
    height={50}
    className="h-12 w-auto"
    priority
  />
</Link>
```

### Logo no footer (branca):
```tsx
<Image
  src="/logo.png"
  alt="Conecta Saúde"
  width={120}
  height={40}
  className="h-8 w-auto brightness-0 invert"
/>
```

### Logo no footer (colorida - se o fundo permitir):
```tsx
<Image
  src="/logo.png"
  alt="Conecta Saúde"
  width={120}
  height={40}
  className="h-8 w-auto"
/>
```

## ✅ Checklist

- [ ] Logo adicionada em `public/logo.png` (ou outro formato)
- [ ] Import `Image` adicionado no Header.tsx
- [ ] Import `Image` adicionado no Footer.tsx
- [ ] Logo atualizada no Header
- [ ] Logo atualizada no Footer
- [ ] Testado em desktop
- [ ] Testado em mobile
- [ ] Tamanho da logo ajustado (width/height)

## 🚀 Após as Alterações

O Next.js vai recarregar automaticamente! Basta:
1. Salvar os arquivos
2. Verificar no navegador (http://localhost:3002)
3. Ajustar tamanhos se necessário

## 💡 Dicas

- **SVG é melhor** para logos (escala sem perder qualidade)
- **PNG transparente** funciona bem também
- Use `priority` no Header para carregar logo mais rápido
- Ajuste `width` e `height` conforme necessário
- Use `className="h-X w-auto"` para manter proporção
