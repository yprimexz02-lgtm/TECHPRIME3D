# 📦 Guia de Instalação - PrimeTech3D

Este guia detalha o processo completo de instalação do **PrimeTech3D** em ambiente local e produção.

---

## 📋 Pré-requisitos

### Software Necessário

- **Node.js 18+** ([Download](https://nodejs.org/))
- **npm** ou **yarn** (incluído com Node.js)
- **Git** ([Download](https://git-scm.com/))

### Conta Necessária

- **World Labs** ([platform.worldlabs.ai](https://platform.worldlabs.ai/)) - API de geração 3D

---

## 🚀 Instalação Local

### 1. Clone o Repositório

```bash
git clone https://github.com/yprimexz02-lgtm/PrimeTech3D.git
cd PrimeTech3D
```

### 2. Instale as Dependências

```bash
# Usando npm
npm install --legacy-peer-deps

# Ou usando yarn
yarn install
```

**Nota:** O flag `--legacy-peer-deps` é necessário devido a conflitos de peer dependencies entre React 19 e algumas bibliotecas.

### 3. Configure Variáveis de Ambiente

```bash
# Crie o arquivo de ambiente
cp .env.local.example .env.local
```

Edite `.env.local`:

```env
# World Labs API Key
NEXT_PUBLIC_WORLD_LABS_API_KEY=sua_api_key_aqui
```

**Como obter a API Key:**

1. Acesse [platform.worldlabs.ai](https://platform.worldlabs.ai/)
2. Faça login ou crie uma conta
3. Vá em **API Keys**
4. Clique em **Create New Key**
5. Copie a chave gerada

### 4. Inicie o Servidor de Desenvolvimento

```bash
# Usando npm
npm run dev

# Ou usando yarn
yarn dev
```

O servidor estará rodando em: **http://localhost:3000**

### 5. Acesse a Aplicação

Abra seu navegador e acesse:

```
http://localhost:3000
```

---

## ⚙️ Configuração Avançada

### Variáveis de Ambiente Opcionais

Crie um arquivo `.env.local` com as seguintes variáveis:

```env
# World Labs API (obrigatório)
NEXT_PUBLIC_WORLD_LABS_API_KEY=sua_api_key_aqui

# Configurações opcionais
NEXT_PUBLIC_MAX_FILE_SIZE=10485760  # 10MB em bytes
NEXT_PUBLIC_ALLOWED_FORMATS=png,jpg,jpeg,webp
NEXT_PUBLIC_DEFAULT_QUALITY=standard
NEXT_PUBLIC_DEFAULT_DETAIL=5
```

### Configuração do Next.js

O arquivo `next.config.ts` já está configurado, mas você pode personalizar:

```typescript
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Configurações personalizadas
  images: {
    domains: ['platform.worldlabs.ai'], // Domínios permitidos para imagens
  },
  // Outras configurações...
}

export default nextConfig
```

### Configuração do Tailwind CSS

O arquivo `tailwind.config.ts` pode ser personalizado:

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Personalizações de tema
      colors: {
        primary: '#your-color',
      },
    },
  },
  plugins: [],
}

export default config
```

---

## 🐳 Instalação com Docker (Opcional)

### 1. Crie `Dockerfile`

```dockerfile
FROM node:18-alpine AS base

# Dependências
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps

# Build
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Produção
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

### 2. Crie `docker-compose.yml`

```yaml
version: '3.8'
services:
  primetech3d:
    build: .
    ports:
      - "3000:3000"
    env_file:
      - .env.local
    restart: unless-stopped
```

### 3. Execute

```bash
docker-compose up -d
```

---

## 🚢 Deploy em Produção

### Deploy no Vercel (Recomendado)

#### 1. Instale Vercel CLI

```bash
npm install -g vercel
```

#### 2. Login

```bash
vercel login
```

#### 3. Deploy

```bash
# Deploy de preview
vercel

# Deploy de produção
vercel --prod
```

#### 4. Configure Variáveis de Ambiente

No dashboard da Vercel:
1. Vá em **Settings** → **Environment Variables**
2. Adicione:
   - `NEXT_PUBLIC_WORLD_LABS_API_KEY` → Sua API key

### Deploy no Netlify

#### 1. Instale Netlify CLI

```bash
npm install -g netlify-cli
```

#### 2. Login e Deploy

```bash
netlify login
netlify deploy --prod
```

#### 3. Configure Build Settings

No dashboard do Netlify:
- **Build command**: `npm run build`
- **Publish directory**: `.next`
- **Environment variables**: Adicione `NEXT_PUBLIC_WORLD_LABS_API_KEY`

### Deploy Manual (VPS/Cloud)

#### 1. Build de Produção

```bash
npm run build
```

#### 2. Inicie o Servidor

```bash
npm start
```

#### 3. Configure Nginx (Opcional)

```nginx
server {
    listen 80;
    server_name seu-dominio.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### 4. Configure PM2 (Opcional)

```bash
# Instale PM2
npm install -g pm2

# Inicie a aplicação
pm2 start npm --name "primetech3d" -- start

# Configure para iniciar no boot
pm2 startup
pm2 save
```

---

## ✅ Verificação da Instalação

### 1. Teste o Servidor

```bash
curl http://localhost:3000
```

Resposta esperada: HTML da página principal

### 2. Teste a API Key

1. Acesse `http://localhost:3000`
2. Clique em "Upload de Foto" ou "Descrição de Texto"
3. Tente gerar um modelo 3D
4. Se funcionar, a API key está configurada corretamente

### 3. Verifique o Console

Abra o DevTools do navegador (F12) e verifique se não há erros no console.

---

## 🐛 Troubleshooting

### Erro: "Module not found"

**Solução:**
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Erro: "Peer dependency conflict"

**Solução:**
```bash
npm install --legacy-peer-deps
```

### Erro: "API key invalid"

**Solução:**
1. Verifique se a API key está correta no `.env.local`
2. Certifique-se de que o arquivo `.env.local` está na raiz do projeto
3. Reinicie o servidor de desenvolvimento

### Erro: "Cannot find module 'three'"

**Solução:**
```bash
npm install three @react-three/fiber @react-three/drei --legacy-peer-deps
```

### Servidor não inicia

**Solução:**
```bash
# Limpe o cache do Next.js
rm -rf .next

# Reinicie
npm run dev
```

### Erro de CORS

**Solução:**
Adicione ao `next.config.ts`:

```typescript
const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,POST,OPTIONS' },
        ],
      },
    ]
  },
}
```

### Erro de espaço em disco

**Solução:**
```bash
# Limpe o cache do npm
npm cache clean --force

# Limpe o cache do Next.js
rm -rf .next
```

---

## 📚 Próximos Passos

Após a instalação:

1. Leia o [QUICKSTART.md](QUICKSTART.md) para começar a usar
2. Consulte a [ARCHITECTURE.md](ARCHITECTURE.md) para entender a estrutura
3. Veja [CONTRIBUTING.md](CONTRIBUTING.md) para contribuir

---

## 📞 Suporte

Problemas na instalação? Abra uma [issue no GitHub](https://github.com/yprimexz02-lgtm/PrimeTech3D/issues).

---

**Desenvolvido por Gabriel**  
Instalação profissional e documentada para máxima facilidade de setup.
