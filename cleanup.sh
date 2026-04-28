#!/bin/bash

# Script de Limpeza - PrimeTech3D
# Remove arquivos de desenvolvimento e build antes de publicar no GitHub

echo "🧹 Iniciando limpeza do projeto PrimeTech3D..."
echo ""

# Contador de arquivos removidos
count=0

# 1. Remover build do Next.js
echo "⚛️  Removendo build do Next.js..."
if [ -d ".next" ]; then
    rm -rf .next
    echo "  ✓ Removido: .next/"
    ((count++))
fi

# 2. Remover node_modules
echo ""
echo "📦 Removendo node_modules..."
if [ -d "node_modules" ]; then
    rm -rf node_modules
    echo "  ✓ Removido: node_modules/"
    echo "  ℹ️  Execute 'npm install' para reinstalar"
    ((count++))
fi

# 3. Remover cache e temporários
echo ""
echo "🗑️  Removendo arquivos temporários..."
find . -type f -name "*.log" -delete 2>/dev/null
find . -type f -name "*.tmp" -delete 2>/dev/null
find . -type f -name "*.temp" -delete 2>/dev/null
find . -type f -name "*~" -delete 2>/dev/null
find . -type f -name ".DS_Store" -delete 2>/dev/null
echo "  ✓ Arquivos temporários removidos"
((count++))

# 4. Remover Vercel
echo ""
echo "🔺 Removendo pasta .vercel..."
if [ -d ".vercel" ]; then
    rm -rf .vercel
    echo "  ✓ Removido: .vercel/"
    ((count++))
fi

# 5. Remover pastas de IA (se existirem)
echo ""
echo "🤖 Removendo vestígios de IA..."
if [ -d ".claude" ]; then
    rm -rf .claude
    echo "  ✓ Removido: .claude/"
    ((count++))
fi

if [ -d ".codex" ]; then
    rm -rf .codex
    echo "  ✓ Removido: .codex/"
    ((count++))
fi

if [ -d ".cursor" ]; then
    rm -rf .cursor
    echo "  ✓ Removido: .cursor/"
    ((count++))
fi

# 6. Remover arquivos de build TypeScript
echo ""
echo "📘 Removendo arquivos de build TypeScript..."
find . -type f -name "*.tsbuildinfo" -delete 2>/dev/null
echo "  ✓ Arquivos .tsbuildinfo removidos"
((count++))

# 7. Verificar .env.local
echo ""
echo "🔐 Verificando arquivos sensíveis..."
if [ -f ".env.local" ]; then
    echo "  ⚠️  ATENÇÃO: .env.local encontrado!"
    echo "     Certifique-se de que está no .gitignore"
    echo "     Execute: git rm --cached .env.local"
else
    echo "  ✓ Nenhum .env.local encontrado (OK)"
fi

# Resumo
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ Limpeza concluída!"
echo "📊 Operações realizadas: $count"
echo ""
echo "📋 Próximos passos:"
echo "  1. Adicione screenshots em docs/images/"
echo "  2. Revise o README.md"
echo "  3. Execute: npm install (para reinstalar dependências)"
echo "  4. Execute: git add ."
echo "  5. Execute: git commit -m 'feat: initial commit'"
echo "  6. Execute: git push -u origin main"
echo ""
echo "📚 Consulte PUBLISH.md para mais detalhes"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
