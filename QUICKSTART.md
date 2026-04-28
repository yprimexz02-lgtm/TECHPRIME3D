# ⚡ Guia Rápido - PrimeTech3D

Comece a gerar modelos 3D em 5 minutos!

---

## 🎯 O Que Você Vai Fazer

1. ✅ Instalar dependências
2. ✅ Configurar API key do World Labs
3. ✅ Iniciar a aplicação
4. ✅ Gerar seu primeiro modelo 3D
5. ✅ Visualizar e baixar

**Tempo estimado:** 5-10 minutos

---

## 🚀 Início Rápido

### 1. Clone e Instale (2 minutos)

```bash
# Clone o repositório
git clone https://github.com/yprimexz02-lgtm/PrimeTech3D.git
cd PrimeTech3D

# Instale dependências
npm install --legacy-peer-deps
```

### 2. Configure API Key (1 minuto)

```bash
# Crie o arquivo de ambiente
cp .env.local.example .env.local
```

Edite `.env.local`:
```env
NEXT_PUBLIC_WORLD_LABS_API_KEY=sua_api_key_aqui
```

**Onde conseguir a API key?**
1. Acesse [platform.worldlabs.ai](https://platform.worldlabs.ai/)
2. Faça login ou crie uma conta
3. Vá em **API Keys** → **Create New Key**
4. Copie a chave

### 3. Inicie o Servidor (30 segundos)

```bash
npm run dev
```

### 4. Acesse a Aplicação

Abra: **http://localhost:3000**

---

## 🎮 Primeiros Passos

### 1. Escolha o Modo de Input

Na tela inicial, você verá duas opções:

**📸 Upload de Foto**
- Envie uma imagem (PNG, JPG, WEBP)
- Ideal para objetos reais
- Máximo 10MB

**✍️ Descrição de Texto**
- Descreva o que quer criar
- Seja específico e detalhado
- Exemplo: "Um dragão vermelho com asas douradas"

### 2. Forneça o Input

#### Modo Foto
1. Clique em **"Upload de Foto"**
2. Arraste uma imagem ou clique para selecionar
3. Aguarde o upload

#### Modo Texto
1. Clique em **"Descrição de Texto"**
2. Digite uma descrição detalhada
3. Exemplo: "Uma cadeira moderna de madeira com estofado azul"

### 3. Ajuste os Parâmetros (Opcional)

**Qualidade:**
- **Standard** - Rápido (2-3 min)
- **High** - Balanceado (5-7 min)
- **Ultra** - Melhor qualidade (10-15 min)

**Detalhamento:** (1-10)
- **1-3** - Baixo detalhamento
- **4-7** - Médio detalhamento
- **8-10** - Alto detalhamento

### 4. Gere o Modelo

1. Clique em **"Gerar Modelo 3D"**
2. Aguarde o processamento
3. Acompanhe o progresso na tela

**Tempo de processamento:**
- Standard: 2-5 minutos
- High: 5-10 minutos
- Ultra: 10-20 minutos

### 5. Visualize e Baixe

**Controles do Visualizador 3D:**
- **Mouse esquerdo + arrastar** - Rotacionar
- **Scroll** - Zoom in/out
- **Mouse direito + arrastar** - Pan (mover)
- **Duplo clique** - Resetar câmera

**Ações disponíveis:**
- 💾 **Baixar** - Salvar modelo (.glb)
- 🔄 **Gerar Novo** - Criar outro modelo
- 📋 **Ver Histórico** - Acessar gerações anteriores

---

## 🎨 Exemplos de Uso

### Exemplo 1: Gerar a Partir de Foto

**Input:** Foto de uma cadeira
**Parâmetros:**
- Qualidade: High
- Detalhamento: 7

**Resultado:** Modelo 3D da cadeira em ~5 minutos

### Exemplo 2: Gerar a Partir de Texto

**Input:** "Um castelo medieval com torres altas e ponte levadiça"
**Parâmetros:**
- Qualidade: Ultra
- Detalhamento: 9

**Resultado:** Modelo 3D detalhado do castelo em ~15 minutos

### Exemplo 3: Objeto Simples

**Input:** "Uma maçã vermelha"
**Parâmetros:**
- Qualidade: Standard
- Detalhamento: 5

**Resultado:** Modelo 3D da maçã em ~3 minutos

---

## 💡 Dicas Pro

### 1. Fotos de Qualidade

**Boas fotos:**
- ✅ Boa iluminação
- ✅ Fundo neutro
- ✅ Objeto centralizado
- ✅ Múltiplos ângulos (se possível)

**Evite:**
- ❌ Fotos escuras
- ❌ Fundo confuso
- ❌ Objeto cortado
- ❌ Baixa resolução

### 2. Descrições Efetivas

**Boas descrições:**
- ✅ Específicas e detalhadas
- ✅ Incluem cores e materiais
- ✅ Mencionam proporções
- ✅ Descrevem características únicas

**Exemplo bom:**
```
"Uma cadeira de escritório moderna com estrutura de alumínio 
prateado, assento e encosto em couro preto, rodízios cromados 
e apoio de braços ajustável"
```

**Exemplo ruim:**
```
"Uma cadeira"
```

### 3. Escolha de Parâmetros

**Para objetos simples:**
- Qualidade: Standard
- Detalhamento: 3-5

**Para objetos complexos:**
- Qualidade: High ou Ultra
- Detalhamento: 7-10

**Para testes rápidos:**
- Qualidade: Standard
- Detalhamento: 3

### 4. Otimize o Tempo

**Estratégia:**
1. Comece com Standard/5 para testar
2. Se gostar, gere novamente com High/8
3. Use Ultra/10 apenas para resultado final

---

## 🔥 Casos de Uso

### 1. Design de Produtos

**Objetivo:** Visualizar conceitos de produtos

**Workflow:**
1. Descreva o produto em texto
2. Gere modelo 3D
3. Visualize de todos os ângulos
4. Itere até ficar satisfeito

### 2. Arquitetura e Interiores

**Objetivo:** Criar modelos de móveis e decoração

**Workflow:**
1. Tire foto do espaço ou móvel
2. Gere modelo 3D
3. Use em software de design 3D
4. Apresente para clientes

### 3. Game Development

**Objetivo:** Criar assets 3D para jogos

**Workflow:**
1. Descreva o asset necessário
2. Gere modelo 3D
3. Baixe e importe no Unity/Unreal
4. Ajuste materiais e texturas

### 4. E-commerce

**Objetivo:** Criar visualizações 3D de produtos

**Workflow:**
1. Tire fotos dos produtos
2. Gere modelos 3D
3. Integre no site
4. Ofereça visualização 360°

---

## ❓ FAQ Rápido

### Quanto tempo leva para gerar um modelo?

**Depende da qualidade:**
- Standard: 2-5 minutos
- High: 5-10 minutos
- Ultra: 10-20 minutos

### Qual formato de arquivo é gerado?

**GLB (GL Transmission Format Binary)**
- Formato padrão para modelos 3D na web
- Compatível com Three.js, Babylon.js, Unity, Blender, etc.

### Posso usar os modelos comercialmente?

**Sim**, desde que respeite os termos de uso do World Labs. Consulte a documentação da API para detalhes.

### Quantos modelos posso gerar?

**Depende do seu plano no World Labs:**
- Free tier: Limitado
- Paid plans: Conforme contratado

### O modelo não ficou bom, o que fazer?

**Tente:**
1. Melhorar a foto (iluminação, ângulo)
2. Ser mais específico na descrição
3. Aumentar qualidade e detalhamento
4. Gerar novamente com parâmetros diferentes

### Posso editar o modelo depois?

**Sim!** Baixe o arquivo .glb e edite em:
- Blender (gratuito)
- Maya
- 3ds Max
- Cinema 4D

---

## 🆘 Precisa de Ajuda?

### Documentação Completa

- 📖 [README.md](README.md) - Visão geral
- 🏗️ [ARCHITECTURE.md](ARCHITECTURE.md) - Arquitetura técnica
- 📦 [INSTALL.md](INSTALL.md) - Instalação detalhada
- 🤝 [CONTRIBUTING.md](CONTRIBUTING.md) - Como contribuir

### Suporte

- 🐛 [Reportar Bug](https://github.com/yprimexz02-lgtm/PrimeTech3D/issues)
- 💡 [Sugerir Feature](https://github.com/yprimexz02-lgtm/PrimeTech3D/issues)

---

## 🎉 Pronto!

Você está pronto para começar a criar modelos 3D incríveis com **PrimeTech3D**!

**Próximos passos:**
1. ✅ Experimente diferentes inputs
2. ✅ Teste vários parâmetros
3. ✅ Explore o histórico
4. ✅ Baixe seus modelos favoritos

---

**Desenvolvido por Gabriel**  
Guia rápido e prático para começar em minutos.
