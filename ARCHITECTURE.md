# 🏗️ Arquitetura do Sistema - PrimeTech3D

## Visão Geral

O **PrimeTech3D** é uma aplicação web moderna construída com Next.js 16 que permite gerar modelos 3D a partir de fotos ou descrições de texto usando a API do World Labs.

## Stack Tecnológico

### Frontend
- **Next.js 16.2.4** - Framework React com App Router
- **React 19.2.4** - Biblioteca UI com Server Components
- **TypeScript 5** - Tipagem estática e segurança de tipos
- **Tailwind CSS 4** - Framework CSS utility-first
- **Framer Motion** - Animações declarativas (opcional)

### Renderização 3D
- **Three.js 0.184** - Engine de renderização 3D WebGL
- **React Three Fiber 9.6** - React renderer para Three.js
- **React Three Drei 10.7** - Helpers e componentes 3D prontos

### Integrações
- **World Labs API** - Geração de modelos 3D com IA
- **Lucide React 1.8** - Biblioteca de ícones SVG

---

## Arquitetura de Alto Nível

```
┌─────────────────────────────────────────────────────────────┐
│                      FRONTEND (Next.js)                      │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │    Input     │  │  Generation  │  │   History    │     │
│  │  Selection   │  │     View     │  │              │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Scene3D (Three.js)                       │  │
│  │  - OrbitControls  - Lighting  - Environment          │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────────┬─────────────────────────────────────┘
                         │
                         │ HTTPS / REST API
                         │
┌────────────────────────▼─────────────────────────────────────┐
│                    World Labs API                            │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         Geração de Modelos 3D com IA                  │  │
│  │  - Image to 3D  - Text to 3D  - Processing           │  │
│  └──────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

---

## Estrutura de Diretórios

```
primetech3d/
│
├── app/                        # Next.js App Router
│   ├── page.tsx                # Página principal (/)
│   ├── layout.tsx              # Layout raiz com metadata
│   ├── globals.css             # Estilos globais e Tailwind
│   └── favicon.ico             # Favicon
│
├── components/                 # Componentes React
│   ├── InputSelection.tsx      # Seleção de modo (foto/texto)
│   ├── GenerationView.tsx      # Interface de geração
│   ├── Scene3D.tsx             # Visualizador 3D com R3F
│   └── GenerationHistory.tsx   # Histórico de gerações
│
├── lib/                        # Bibliotecas e utilitários
│   └── worldlabs.ts            # Cliente da API World Labs
│
├── public/                     # Assets estáticos
│   └── assets/                 # Imagens, ícones, etc.
│
├── .next/                      # Build do Next.js (ignorado)
├── node_modules/               # Dependências (ignorado)
│
├── .env.local                  # Variáveis de ambiente (ignorado)
├── .gitignore                  # Arquivos ignorados pelo Git
├── next.config.ts              # Configuração do Next.js
├── tsconfig.json               # Configuração do TypeScript
├── tailwind.config.ts          # Configuração do Tailwind
├── postcss.config.mjs          # Configuração do PostCSS
├── eslint.config.mjs           # Configuração do ESLint
├── package.json                # Dependências e scripts
│
├── README.md                   # Documentação principal
├── ARCHITECTURE.md             # Este arquivo
├── INSTALL.md                  # Guia de instalação
├── QUICKSTART.md               # Guia rápido
├── CHANGELOG.md                # Histórico de versões
├── CONTRIBUTING.md             # Guia de contribuição
└── LICENSE                     # Licença MIT
```

---

## Camadas da Aplicação

### 1. Camada de Apresentação (UI)

**Responsabilidades:**
- Renderização da interface do usuário
- Gerenciamento de estado local (React hooks)
- Validação de formulários
- Feedback visual e animações
- Comunicação com a API World Labs

**Componentes Principais:**

#### InputSelection
- Tela inicial com duas opções de input
- Cards interativos com gradientes
- Navegação para GenerationView

#### GenerationView
- Interface principal de geração
- Painel de input (upload ou textarea)
- Painel de parâmetros (qualidade, detalhamento)
- Preview 3D interativo
- Histórico de gerações

#### Scene3D
- Visualizador 3D usando React Three Fiber
- Controles de órbita (rotação, zoom, pan)
- Iluminação ambiente e direcional
- Grid de referência
- Environment mapping

#### GenerationHistory
- Lista de gerações anteriores
- Thumbnails dos modelos
- Informações de data/hora
- Ações de visualizar e excluir

### 2. Camada de Serviços

**Responsabilidades:**
- Integração com World Labs API
- Processamento de uploads
- Polling de status de geração
- Gerenciamento de cache local
- Download de modelos

**Cliente World Labs:**

```typescript
class WorldLabsClient {
  // Gerar modelo 3D a partir de imagem
  async generateFromImage(file: File, params: GenerationParams): Promise<GenerationResponse>
  
  // Gerar modelo 3D a partir de texto
  async generateFromText(prompt: string, params: GenerationParams): Promise<GenerationResponse>
  
  // Verificar status de geração
  async getGenerationStatus(id: string): Promise<StatusResponse>
  
  // Poll até completar
  async pollGenerationStatus(id: string): Promise<CompletedResponse>
  
  // Download do modelo
  async downloadModel(url: string): Promise<Blob>
}
```

### 3. Camada de Renderização 3D

**Responsabilidades:**
- Renderização WebGL via Three.js
- Carregamento de modelos 3D
- Controles de câmera
- Iluminação e materiais
- Performance e otimização

**Componentes Three.js:**

```tsx
<Canvas>
  <PerspectiveCamera position={[0, 0, 5]} />
  <OrbitControls />
  <ambientLight intensity={0.5} />
  <directionalLight position={[10, 10, 5]} />
  <Model url={modelUrl} />
  <Grid />
  <Environment preset="sunset" />
</Canvas>
```

---

## Fluxo de Dados

### Fluxo de Geração de Modelo 3D

```
1. Usuário seleciona modo (foto ou texto)
   ↓
2. Usuário fornece input
   - Modo Foto: Upload de imagem
   - Modo Texto: Descrição textual
   ↓
3. Usuário ajusta parâmetros (opcional)
   - Qualidade: standard | high | ultra
   - Detalhamento: 1-10
   ↓
4. Clica em "Gerar Modelo 3D"
   ↓
5. Frontend chama worldLabsClient.generateFrom*()
   ↓
6. World Labs API processa a requisição
   - Retorna generation_id
   - Status inicial: "processing"
   ↓
7. Frontend inicia polling
   - Chama getGenerationStatus() a cada 5s
   - Exibe progresso para o usuário
   ↓
8. Quando status = "completed"
   - Recebe URL do modelo 3D
   - Carrega modelo no Scene3D
   ↓
9. Usuário visualiza e interage
   - Rotação, zoom, pan
   - Download do modelo
   ↓
10. Modelo salvo no histórico local
    - localStorage ou IndexedDB
    - Thumbnail gerado
```

### Fluxo de Visualização 3D

```
1. Scene3D recebe URL do modelo
   ↓
2. React Three Fiber carrega o modelo
   - GLTFLoader para arquivos .glb
   - OBJLoader para arquivos .obj
   ↓
3. Modelo é adicionado à cena
   - Centralizado automaticamente
   - Escala ajustada
   ↓
4. Usuário interage com OrbitControls
   - Mouse: rotação e zoom
   - Touch: gestos multi-touch
   ↓
5. Renderização em tempo real
   - 60 FPS quando possível
   - Otimizações automáticas
```

---

## Padrões de Design

### 1. Component Composition Pattern
Componentes são compostos de componentes menores e reutilizáveis.

```tsx
<GenerationView>
  <InputPanel />
  <ParametersPanel />
  <Scene3D />
  <GenerationHistory />
</GenerationView>
```

### 2. Custom Hooks Pattern
Lógica reutilizável encapsulada em hooks.

```typescript
// useGeneration.ts
export function useGeneration() {
  const [status, setStatus] = useState<GenerationStatus>('idle')
  const [model, setModel] = useState<Model | null>(null)
  
  const generate = async (input: Input) => {
    // Lógica de geração
  }
  
  return { status, model, generate }
}
```

### 3. Service Layer Pattern
Lógica de API isolada em serviços reutilizáveis.

```typescript
// lib/worldlabs.ts
export const worldLabsClient = new WorldLabsClient({
  apiKey: process.env.NEXT_PUBLIC_WORLD_LABS_API_KEY
})
```

### 4. Server Components Pattern
Uso de Server Components do Next.js quando possível.

```tsx
// app/page.tsx (Server Component)
export default function HomePage() {
  return <ClientComponent />
}

// components/GenerationView.tsx (Client Component)
'use client'
export default function GenerationView() {
  // Lógica com hooks
}
```

---

## Segurança

### API Key Protection
- API key armazenada em `.env.local`
- Nunca exposta no código cliente
- Validação no servidor (se houver API routes)

### Input Validation
- Validação de tipo de arquivo (PNG, JPG, WEBP)
- Limite de tamanho de arquivo (10MB)
- Sanitização de texto de entrada
- Rate limiting (se implementado)

### CORS
- Configurado para aceitar apenas domínios autorizados
- Headers de segurança configurados

---

## Performance

### Frontend
- **Code Splitting**: Componentes carregados sob demanda
- **Lazy Loading**: Scene3D carregado apenas quando necessário
- **Memoization**: React.memo para componentes puros
- **Debouncing**: Inputs de texto com debounce

### Renderização 3D
- **LOD (Level of Detail)**: Modelos simplificados para preview
- **Frustum Culling**: Renderiza apenas o que está visível
- **Texture Compression**: Texturas otimizadas
- **Instancing**: Reutilização de geometrias

### Otimizações Next.js
- **Image Optimization**: next/image para imagens
- **Font Optimization**: next/font para fontes
- **Static Generation**: Páginas estáticas quando possível
- **Edge Runtime**: Funções edge para baixa latência

---

## Escalabilidade

### Horizontal Scaling
- Frontend: Deploy em CDN (Vercel/Netlify)
- API: Serverless functions escaláveis
- Storage: CDN para modelos 3D

### Caching
- Cache de modelos gerados
- Cache de thumbnails
- Service Worker para offline (futuro)

---

## Monitoramento

### Logs
- Erros de geração
- Tempo de processamento
- Taxa de sucesso/falha

### Métricas
- Tempo médio de geração
- Uso de API (quota)
- Performance de renderização 3D

---

## Roadmap Técnico

### v1.1 (Próximo)
- [ ] Suporte a múltiplos formatos (OBJ, FBX)
- [ ] Editor de materiais
- [ ] Compartilhamento de modelos
- [ ] PWA com offline support

### v1.2 (Futuro)
- [ ] Backend próprio (API routes)
- [ ] Banco de dados (PostgreSQL)
- [ ] Autenticação de usuários
- [ ] Galeria pública

### v2.0 (Visão)
- [ ] Integração com Spark.js
- [ ] Suporte a animações
- [ ] AR preview
- [ ] Modo colaborativo

---

## Contribuindo

Para contribuir com melhorias na arquitetura, consulte [CONTRIBUTING.md](CONTRIBUTING.md).

---

**Desenvolvido por Gabriel**  
Arquitetura moderna e escalável para geração de modelos 3D com IA.
