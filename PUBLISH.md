# 🚀 Guia de Publicação no GitHub

Este documento contém instruções passo a passo para publicar o **PrimeTech3D** no GitHub de forma profissional.

---

## ✅ Checklist Pré-Publicação

Antes de publicar, verifique:

- [x] README.md completo e profissional
- [x] LICENSE criada (MIT)
- [x] CONTRIBUTING.md com diretrizes
- [x] CHANGELOG.md atualizado
- [x] ARCHITECTURE.md documentada
- [x] INSTALL.md com guia detalhado
- [x] QUICKSTART.md para início rápido
- [x] .gitignore configurado
- [ ] Screenshots adicionados em `docs/images/`
- [ ] Variáveis sensíveis removidas
- [ ] Código revisado
- [ ] Build funcionando

---

## 🧹 Limpeza Final

### Execute o Script de Limpeza

**Windows:**
```bash
cleanup.bat
```

**Linux/Mac:**
```bash
chmod +x cleanup.sh
./cleanup.sh
```

Isso removerá:
- ❌ Build do Next.js (.next/)
- ❌ node_modules/
- ❌ Cache e temporários
- ❌ Pasta .vercel/
- ❌ Vestígios de IA

### Verifique Arquivos Sensíveis

```bash
# Procurar por possíveis secrets
grep -r "WORLD_LABS_API_KEY" . --exclude-dir=node_modules --exclude="*.md" | head -20

# Verificar se .env.local não está commitado
git status | grep ".env.local"
```

**IMPORTANTE:** Se encontrar `.env.local` no git status, remova:
```bash
git rm --cached .env.local
```

---

## 📸 Adicionar Screenshots

**CRÍTICO:** Antes de publicar, adicione screenshots reais em `docs/images/`:

### 1. Inicie a Aplicação

```bash
npm run dev
```

### 2. Capture as Telas

Acesse `http://localhost:3000` e capture:

1. **home.png** - Tela inicial com seleção de modo
2. **generation-photo.png** - Interface de geração com foto
3. **generation-text.png** - Interface de geração com texto
4. **viewer-3d.png** - Visualizador 3D com modelo
5. **history.png** - Histórico de gerações

### 3. Otimize as Imagens

```bash
# Redimensione para largura máxima de 1200px
# Use ferramentas como:
# - TinyPNG (https://tinypng.com/)
# - ImageOptim (Mac)
# - GIMP (multiplataforma)
```

### 4. Salve em `docs/images/`

```bash
mkdir -p docs/images
# Copie as imagens para docs/images/
```

---

## 🔐 Verificar Segurança

### 1. Revise o .gitignore

Certifique-se de que está ignorando:

```gitignore
# Environment
.env*

# Build
.next/
out/
build/

# Dependencies
node_modules/

# Vercel
.vercel/

# Logs
*.log
```

### 2. Verifique Commits Anteriores

```bash
# Procurar por secrets em commits
git log --all --full-history --source --pretty=format: -- .env.local
```

Se encontrar `.env.local` commitado:
```bash
# Remover do histórico (CUIDADO!)
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch .env.local" \
  --prune-empty --tag-name-filter cat -- --all
```

---

## 📝 Atualizar Informações

### 1. Atualizar README.md

Substitua placeholders:

```bash
# Procurar por placeholders
grep -r "seu-usuario\|repository-url" *.md
```

Substitua:
- `<repository-url>` → `https://github.com/yprimexz02-lgtm/PrimeTech3D.git`
- `seu-usuario` → `yprimexz02-lgtm`

### 2. Atualizar package.json

```json
{
  "name": "primetech3d",
  "version": "1.0.0",
  "description": "Gerador de modelos 3D usando World Labs API",
  "author": "Gabriel <seu-email@exemplo.com>",
  "repository": {
    "type": "git",
    "url": "https://github.com/yprimexz02-lgtm/PrimeTech3D.git"
  },
  "bugs": {
    "url": "https://github.com/yprimexz02-lgtm/PrimeTech3D/issues"
  },
  "homepage": "https://github.com/yprimexz02-lgtm/PrimeTech3D#readme"
}
```

---

## 🎯 Criar Repositório no GitHub

### Opção 1: Via Interface Web

1. Acesse [github.com/new](https://github.com/new)
2. **Nome:** `PrimeTech3D`
3. **Descrição:** `🎨 Gerador de modelos 3D usando World Labs API - Next.js + Three.js + TypeScript`
4. **Visibilidade:** Público
5. **NÃO** inicialize com README, .gitignore ou LICENSE (já temos)
6. Clique em **"Create repository"**

### Opção 2: Via GitHub CLI

```bash
gh repo create PrimeTech3D \
  --public \
  --description "🎨 Gerador de modelos 3D usando World Labs API" \
  --source=. \
  --remote=origin
```

---

## 🚀 Publicar o Código

### 1. Verificar Status do Git

```bash
git status
```

Se não for um repositório git:
```bash
git init
```

### 2. Configurar Usuário

```bash
git config user.name "Gabriel"
git config user.email "seu-email@exemplo.com"
```

### 3. Adicionar Arquivos

```bash
# Adicionar todos os arquivos
git add .

# Verificar o que será commitado
git status

# Se houver algo indesejado, adicione ao .gitignore e:
git reset HEAD arquivo-indesejado
```

### 4. Primeiro Commit

```bash
git commit -m "feat: initial commit - PrimeTech3D v1.0.0

Gerador de modelos 3D usando World Labs API

Funcionalidades principais:
- Dual input mode (foto ou texto)
- Geração 3D em tempo real
- Preview interativo com Three.js
- Controles de parâmetros (qualidade e detalhamento)
- Histórico de gerações
- Download de modelos

Stack tecnológico:
- Frontend: Next.js 16.2.4 + React 19.2.4 + TypeScript 5
- Renderização 3D: Three.js + React Three Fiber + Drei
- Estilização: Tailwind CSS 4
- API: World Labs para geração 3D
- Ícones: Lucide React

Documentação:
- README.md completo com badges e guias
- ARCHITECTURE.md com arquitetura detalhada
- INSTALL.md com guia de instalação passo a passo
- QUICKSTART.md para início rápido em 5 minutos
- CHANGELOG.md com histórico de versões
- CONTRIBUTING.md com diretrizes de contribuição
- Scripts de limpeza (cleanup.sh e cleanup.bat)

Desenvolvido por Gabriel"
```

### 5. Adicionar Remote

```bash
# Adicionar repositório remoto
git remote add origin https://github.com/yprimexz02-lgtm/PrimeTech3D.git

# Verificar
git remote -v
```

### 6. Push Inicial

```bash
# Criar branch main e fazer push
git branch -M main
git push -u origin main
```

---

## 🏷️ Criar Release

### Via Interface Web

1. Vá para o repositório no GitHub
2. Clique em **"Releases"** → **"Create a new release"**
3. **Tag:** `v1.0.0`
4. **Title:** `v1.0.0 - Lançamento Oficial`
5. **Descrição:** Copie do CHANGELOG.md
6. Clique em **"Publish release"**

### Via GitHub CLI

```bash
gh release create v1.0.0 \
  --title "v1.0.0 - Lançamento Oficial" \
  --notes-file CHANGELOG.md
```

---

## 📋 Configurar Repositório

### 1. Adicionar Topics

No GitHub, vá em **Settings** → **Topics** e adicione:

```
3d-generation
world-labs
nextjs
react
typescript
threejs
react-three-fiber
tailwindcss
3d-models
ai-generation
webgl
```

### 2. Configurar About

- **Description:** `🎨 Gerador de modelos 3D usando World Labs API - Next.js + Three.js + TypeScript`
- **Website:** (se tiver deploy)
- **Topics:** (adicione os acima)

### 3. Configurar Branch Protection (Opcional)

Para projetos colaborativos:

1. **Settings** → **Branches** → **Add rule**
2. **Branch name pattern:** `main`
3. Marque:
   - ✅ Require pull request reviews before merging
   - ✅ Require status checks to pass before merging

---

## 🎨 Melhorar Apresentação

### 1. Adicionar Badges

No README.md, os badges já estão incluídos:

```markdown
![Next.js](https://img.shields.io/badge/Next.js-16.2.4-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Three.js](https://img.shields.io/badge/Three.js-Latest-black?style=for-the-badge&logo=three.js)
```

### 2. Criar GitHub Actions (Opcional)

Crie `.github/workflows/build.yml`:

```yaml
name: Build

on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install --legacy-peer-deps
      - run: npm run build
```

---

## 📢 Divulgação

Após publicar:

### 1. Redes Sociais

**LinkedIn:**
```
🎨 Acabei de lançar o PrimeTech3D!

Um gerador de modelos 3D usando World Labs API com:
✅ Dual input (foto ou texto)
✅ Preview interativo 3D
✅ Controles de qualidade
✅ Download de modelos

Stack: Next.js + Three.js + TypeScript

Confira: [link-do-repo]

#NextJS #ThreeJS #3D #WebGL #TypeScript
```

**Twitter/X:**
```
🎨 PrimeTech3D - Gerador de modelos 3D

✨ Foto → Modelo 3D
✨ Texto → Modelo 3D
✨ Preview interativo
✨ World Labs API

Stack: Next.js + Three.js + TS

⭐ Star: [link]

#buildinpublic #NextJS #ThreeJS
```

### 2. Comunidades

- **Reddit:** r/nextjs, r/reactjs, r/threejs, r/webdev
- **Dev.to:** Escreva um artigo sobre o projeto
- **Product Hunt:** Submeta o produto (se tiver deploy)

---

## 🔄 Manutenção Contínua

### Commits Futuros

Use **Conventional Commits**:

```bash
git commit -m "feat: adiciona suporte para formato OBJ"
git commit -m "fix: corrige bug no upload de imagens"
git commit -m "docs: atualiza guia de instalação"
git commit -m "refactor: simplifica lógica de polling"
git commit -m "perf: otimiza renderização 3D"
```

### Versionamento

Siga **Semantic Versioning**:

- **MAJOR** (2.0.0): Mudanças incompatíveis
- **MINOR** (1.1.0): Novas funcionalidades compatíveis
- **PATCH** (1.0.1): Correções de bugs

### Atualizar CHANGELOG

Sempre que lançar uma nova versão:

```bash
# Edite CHANGELOG.md
# Adicione a nova versão no topo

git add CHANGELOG.md
git commit -m "docs: atualiza changelog para v1.1.0"
git tag v1.1.0
git push origin main --tags
```

---

## ✅ Checklist Final

Antes de considerar publicado:

- [ ] Código limpo e revisado
- [ ] Screenshots adicionados
- [ ] README atualizado com usuário correto
- [ ] Sem secrets ou dados sensíveis
- [ ] .gitignore configurado
- [ ] Build funcionando (`npm run build`)
- [ ] Primeiro commit feito
- [ ] Push para GitHub concluído
- [ ] Release v1.0.0 criada
- [ ] Topics adicionados
- [ ] About configurado

---

## 🎉 Pronto!

Seu repositório está publicado profissionalmente!

**Link do repositório:**
```
https://github.com/yprimexz02-lgtm/PrimeTech3D
```

**Próximos passos:**
1. ✅ Compartilhe o link
2. ✅ Monitore issues e PRs
3. ✅ Continue desenvolvendo
4. ✅ Mantenha a documentação atualizada

---

**Desenvolvido por Gabriel**  
Guia completo para publicação profissional no GitHub.
