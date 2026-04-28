@echo off
REM Script de Limpeza - PrimeTech3D
REM Remove arquivos de desenvolvimento e build antes de publicar no GitHub

echo.
echo ============================================
echo   Limpeza do Projeto PrimeTech3D
echo ============================================
echo.

set count=0

REM 1. Remover build do Next.js
echo [1/7] Removendo build do Next.js...
if exist ".next" (
    rmdir /s /q ".next"
    echo   - Removido: .next\
    set /a count+=1
)

REM 2. Remover node_modules
echo.
echo [2/7] Removendo node_modules...
if exist "node_modules" (
    rmdir /s /q "node_modules"
    echo   - Removido: node_modules\
    echo   - Execute 'npm install' para reinstalar
    set /a count+=1
)

REM 3. Remover cache e temporarios
echo.
echo [3/7] Removendo arquivos temporarios...
del /s /q *.log 2>nul
del /s /q *.tmp 2>nul
del /s /q *.temp 2>nul
del /s /q *~ 2>nul
del /s /q .DS_Store 2>nul
echo   - Arquivos temporarios removidos
set /a count+=1

REM 4. Remover Vercel
echo.
echo [4/7] Removendo pasta .vercel...
if exist ".vercel" (
    rmdir /s /q ".vercel"
    echo   - Removido: .vercel\
    set /a count+=1
)

REM 5. Remover pastas de IA
echo.
echo [5/7] Removendo vestigios de IA...
if exist ".claude" (
    rmdir /s /q ".claude"
    echo   - Removido: .claude\
    set /a count+=1
)

if exist ".codex" (
    rmdir /s /q ".codex"
    echo   - Removido: .codex\
    set /a count+=1
)

if exist ".cursor" (
    rmdir /s /q ".cursor"
    echo   - Removido: .cursor\
    set /a count+=1
)

REM 6. Remover arquivos de build TypeScript
echo.
echo [6/7] Removendo arquivos de build TypeScript...
del /s /q *.tsbuildinfo 2>nul
echo   - Arquivos .tsbuildinfo removidos
set /a count+=1

REM 7. Verificar .env.local
echo.
echo [7/7] Verificando arquivos sensiveis...
if exist ".env.local" (
    echo   [ATENCAO] .env.local encontrado!
    echo   Certifique-se de que esta no .gitignore
    echo   Execute: git rm --cached .env.local
) else (
    echo   - Nenhum .env.local encontrado (OK^)
)

REM Resumo
echo.
echo ============================================
echo   Limpeza Concluida!
echo ============================================
echo.
echo Operacoes realizadas: %count%
echo.
echo Proximos passos:
echo   1. Adicione screenshots em docs\images\
echo   2. Revise o README.md
echo   3. Execute: npm install (para reinstalar)
echo   4. Execute: git add .
echo   5. Execute: git commit -m "feat: initial commit"
echo   6. Execute: git push -u origin main
echo.
echo Consulte PUBLISH.md para mais detalhes
echo.
pause
