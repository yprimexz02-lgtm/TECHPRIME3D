# Contribuindo para o PrimeTech3D

Obrigado por considerar contribuir com o PrimeTech3D! Este documento fornece diretrizes para contribuições.

## 🤝 Como Contribuir

### 1. Fork e Clone

```bash
# Fork o repositório no GitHub
# Depois clone seu fork
git clone https://github.com/seu-usuario/PrimeTech3D.git
cd PrimeTech3D
```

### 2. Crie uma Branch

```bash
# Crie uma branch para sua feature/fix
git checkout -b feature/minha-feature
# ou
git checkout -b fix/meu-fix
```

### 3. Faça suas Mudanças

- Escreva código limpo e bem documentado
- Siga os padrões de código do projeto
- Adicione testes se aplicável
- Atualize a documentação se necessário

### 4. Commit

Use mensagens de commit descritivas seguindo o padrão Conventional Commits:

```bash
# Exemplos
git commit -m "feat: adiciona suporte para formato OBJ"
git commit -m "fix: corrige bug no upload de imagens"
git commit -m "docs: atualiza guia de instalação"
git commit -m "refactor: simplifica lógica de polling"
```

**Tipos de commit:**
- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Mudanças na documentação
- `style`: Formatação, ponto e vírgula, etc
- `refactor`: Refatoração de código
- `test`: Adição ou correção de testes
- `chore`: Tarefas de manutenção

### 5. Push e Pull Request

```bash
# Push para seu fork
git push origin feature/minha-feature

# Abra um Pull Request no GitHub
```

## 📋 Diretrizes de Código

### TypeScript

- Use tipagem estática sempre que possível
- Evite `any`, prefira tipos específicos
- Use interfaces para objetos complexos
- Documente funções públicas com JSDoc

```typescript
// ✅ Bom
interface GenerationParams {
  quality: 'standard' | 'high' | 'ultra'
  detail: number
}

// ❌ Evite
const params: any = { ... }
```

### React/Next.js

- Use componentes funcionais com hooks
- Prefira Server Components quando possível
- Use `'use client'` apenas quando necessário
- Mantenha componentes pequenos e focados

```tsx
// ✅ Bom
export default function MyComponent({ data }: Props) {
  return <div>{data}</div>
}

// ❌ Evite componentes muito grandes
```

### Estilização

- Use Tailwind CSS para estilos
- Mantenha classes organizadas
- Use variáveis CSS para cores e espaçamentos
- Prefira utility classes a CSS customizado

```tsx
// ✅ Bom
<div className="flex items-center gap-4 p-6 rounded-lg bg-gray-900">

// ❌ Evite inline styles
<div style={{ display: 'flex', padding: '24px' }}>
```

## 🧪 Testes

Antes de submeter um PR:

```bash
# Verifique se o build funciona
npm run build

# Execute o linter
npm run lint

# Teste localmente
npm run dev
```

## 📝 Documentação

- Atualize o README.md se adicionar funcionalidades
- Adicione comentários em código complexo
- Documente APIs e interfaces públicas
- Atualize o CHANGELOG.md

## 🐛 Reportando Bugs

Ao reportar bugs, inclua:

1. **Descrição clara** do problema
2. **Passos para reproduzir**
3. **Comportamento esperado**
4. **Comportamento atual**
5. **Screenshots** (se aplicável)
6. **Ambiente** (OS, browser, versão do Node)

## 💡 Sugerindo Features

Ao sugerir features:

1. **Descreva o problema** que a feature resolve
2. **Explique a solução** proposta
3. **Considere alternativas**
4. **Adicione mockups** se for UI (opcional)

## 🔍 Code Review

Todos os PRs passam por code review. Esperamos:

- Código limpo e legível
- Testes passando
- Documentação atualizada
- Sem conflitos com a branch main
- Commits bem organizados

## 📜 Código de Conduta

- Seja respeitoso e profissional
- Aceite feedback construtivo
- Foque no código, não na pessoa
- Ajude outros contribuidores

## ❓ Dúvidas

Se tiver dúvidas:

- Abra uma [issue](https://github.com/yprimexz02-lgtm/PrimeTech3D/issues)
- Pergunte no PR
- Consulte a documentação

## 🎉 Obrigado!

Suas contribuições tornam o PrimeTech3D melhor para todos!

---

**Desenvolvido por Gabriel**  
Contribuições são sempre bem-vindas!
