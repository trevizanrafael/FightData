# IDV VISUAL — FIGHTDATA 🥋📊

## Objetivo Visual

O FightData deve transmitir a sensação de:

* portal profissional de esportes de combate;
* banco de dados de atletas e lutas;
* sistema estatístico moderno;
* visual semelhante a sites como Sherdog, Tapology e UFC Stats;
* aparência limpa, séria e extremamente funcional;
* foco total em leitura rápida de resultados.

A interface deve parecer um **"terminal moderno de combate"**, com forte inspiração em rankings, cards de luta e histórico profissional de atletas.

---

# DESIGN SYSTEM IMPLEMENTADO

## Paleta de cores

### Fundo principal
* `#f2f2f2` — bg principal
* `#ebebeb` — bg alternativo (seção headers)
* `#ffffff` — cards e boxes

### Texto
* `#1a1a1a` — charcoal (texto principal / navbar)
* `#2b2b2b` — dark
* `#5e5e5e` — mid (texto secundário / derrota)
* `#bdbdbd` — light-gray (placeholder / bordas suaves)
* `#dcdcdc` — border

### Acento dourado
* `#c9a84c` — gold (academia, destaque)
* `#e4c06e` — gold-light (tagline navbar)

### Cores de resultado
* `#39c739` — vitória (W)
* `#5e5e5e` — derrota (L)
* `#6ea8ff` — empate (D)
* `#bdbdbd` — cancelada (C)

---

## Tipografia

* **Família**: Inter (Google Fonts)
* **Pesos usados**: 400, 500, 600, 700, 800, 900
* **Labels de seção**: uppercase, letter-spacing 2px, 11px, weight 700
* **Nomes**: bold/700–800, charcoal
* **Metadados secundários**: 11px, weight 400, cor mid ou gold

---

# NAVBAR

## Características
* Fundo: `#1a1a1a` (charcoal)
* Borda inferior: 2px dourado (`#c9a84c`)
* Altura: 52px
* Logo: invertida para branco com `filter: brightness(0) invert(1)`
* Subtítulo "Combat Archive" em gold-light, uppercase, letter-spacing 2px

## Links de navegação
* Uppercase, 12px, weight 600, letter-spacing 0.5px
* Cor inativa: `rgba(255,255,255,.55)`
* Hover: `rgba(255,255,255,.9)`
* Ativo: branco + borda inferior dourada de 2px

## Usuário
* Avatar circular com borda sutil
* Nome em branco/70%
* Botão "Sair" com borda rgba + hover sutil

---

# LAYOUT DE PÁGINAS

## Estrutura geral
```
[Navbar — charcoal + borda dourada]
[Content — max-width 1060px, padding 28px 24px]
  [Section Header — bg #ebebeb, border, uppercase label]
  [Content Box — bg #fff, border, sem border-radius]
```

## Section Header
* Background: `#ebebeb`
* Borda: `1px solid #dcdcdc`
* Padding: `10px 16px`
* Label: `font-size: 11px`, weight 700, uppercase, letter-spacing 2px, cor `#2b2b2b`
* Botões à direita: pequenos, uppercase, 11px

## Bordas e raios
* `border-radius: 0` — sem arredondamento nos containers principais
* `border-radius: 3px` — apenas em botões de ação pequenos
* Todas as bordas: `1px solid #dcdcdc`

---

# COMPONENTE: FIGHT ROW (linha de luta)

## Estrutura horizontal
```
[STATUS] [SEP] [ATLETA] [RESULTADO] [DATA] [EXPAND]
```

### Bloco STATUS
* Largura: 44px
* Altura total da linha (align-self: stretch)
* Letra: 14px, weight 800
* W → background `#39c739`, texto branco
* L → background `#5e5e5e`, texto branco
* D → background `#6ea8ff`, texto branco
* C → background `#ebebeb`, texto mid, borda direita

### Bloco ATLETA
* Nome: 13px, bold, charcoal, underline invisível → visível no hover
* Modalidade/estilo: 11px, cor gold `#c9a84c`

### Bloco RESULTADO
* Método: 13px, bold, charcoal
* Evento: 11px, weight 400, mid

### Bloco DATA
* Ano: 13px, bold
* Dia/mês: 10px, mid
* Alinhamento: direita

### Botão EXPAND (+)
* Circular, 28px
* Borda `#dcdcdc`, cor mid
* Hover: borda charcoal, bg bg-alt

### Hover da linha
* Background: `#fafafa`
* Underline do nome: aparece

---

# COMPONENTE: ATHLETE HEADER

## Cabeçalho do atleta no dashboard
* Fundo branco, borda simples
* Avatar circular 52px com borda `#dcdcdc`
* Nome: 20px, weight 800, charcoal
* Record: colunas com número grande (22px, bold) + label uppercase 9px

---

# COMPONENTE: OPPONENT ROW (linha de oponente)

## Estrutura horizontal
```
[FOTO] | [INFO: nome + academia] | [AÇÕES: Editar · Remover]
```

* Foto: 32px circular, placeholder com inicial
* Nome: 13px, bold, charcoal
* Academia: 11px, gold `#c9a84c` / light-gray se vazio
* Botões: 28px altura, uppercase 10px, borda simples
* Remover: cor vermelha `#c0392b` com hover bg vermelho claro

---

# FORMULÁRIOS

## Inputs
* Altura: 36–38px
* Border: `1px solid #dcdcdc`
* Background inativo: `#f2f2f2`
* Background ativo (focus): branco + borda charcoal
* Sem border-radius
* Placeholder: `#bdbdbd`

## Botão primário (submit)
* Background: charcoal `#1a1a1a`
* Hover: `#2b2b2b`
* Sem border-radius (ou 3px máximo)
* Texto: uppercase, 11px, weight 700

---

# PÁGINA DE LOGIN

## Estrutura: 2 colunas (50/50)

### Coluna esquerda — branding (charcoal)
* Barra dourada no topo (2px)
* Logo + "FightData" + "Combat Archive" em gold-light
* Eyebrow "Portal de Combate" em gold
* Headline grande branca, sem destaques coloridos
* Feature list em tabela: índice dourado `01/02/03` + separador vertical + título + descrição
* Sem emojis

### Coluna direita — login (bg cinza)
* Barra dourada no topo espelhada
* Section header "ACESSO AO SISTEMA" igual aos outros
* Form box: branco, borda simples
* Botão Google: flat, borda sutil, hover discreto
* Nota de segurança: borda superior charcoal, fundo cinza claro

---

# LOGOS

## Variantes
* `logo-dark.png` — FD dourado em fundo escuro (para uso na navbar charcoal, invertido para branco via CSS)
* `logo-light.png` — FD em fundo branco (para uso em fundos claros)

## Uso
* Navbar: `logo-dark.png` com `filter: brightness(0) invert(1)`
* Login (painel escuro): `logo-dark.png` com filter invertido

---

# ANIMAÇÕES

Mínimas e funcionais:

* `fadeUp` — entrada de elementos (opacity 0 → 1 + translateY)
* Hover nas linhas: background `#fafafa`, transition 0.22s ease
* Hover nos botões: background change, border-color change
* Sem gradients animados, sem glows, sem partículas

---

# SENSAÇÃO FINAL

O sistema deve transmitir:

* organização profissional;
* histórico esportivo;
* banco de dados oficial;
* visual esportivo moderno e sério;
* leitura extremamente rápida;
* aparência semelhante a softwares usados por ligas profissionais (Sherdog, Tapology, UFC Stats).

O usuário deve sentir que está navegando em um **"UFC Fight Archive moderno"**.
