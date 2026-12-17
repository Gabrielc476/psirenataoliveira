# DESIGN.md — Psi. Renata Oliveira (v2 · Dossiê Editorial Executivo)

## Direção Visual: Dossiê Editorial Executivo & Consultório Privado
Superfície desenhada para profissionais corporativos de alta exigência (28 a 50 anos) que leem majoritariamente no celular à noite. Rejeita tanto o template de caixas arredondadas SaaS quanto o funil de vendas clínico barulhento: a arquitetura é construída por **capítulos cromáticos de largura total** (Vinho Marsala e Verde Oliva assumindo regiões inteiras) alternados com páginas de papel marfim estruturadas por **fios editoriais de `1px`** (`hairline rules`).

## Tokens de Cor (Extraídos das Peças Oficiais — Prontos para Ajuste Pós-Manual)
- **Porcelana Clara (`--bg-parchment`):** `#FAF8F7`
- **Névoa Rosada Sutil (`--bg-sand`):** `#F3ECEA`
- **Branco Puro / Cards (`--surface-paper`):** `#FFFFFF`
- **Vinho Marsala (`--brand-wine` — Pilar I & Fechamento):** `#6D353C` (`--brand-wine-deep`: `#461F25`)
- **Verde Oliva Quente (`--brand-olive` — Pilar II & Acentos de Carreira):** `#555B19` (`--brand-olive-deep`: `#3B3F10`)
- **Terracota Rosado (`--brand-terracotta` — sobre claro):** `#9E615B`
- **Terracota Claro (`--brand-terracotta-on-dark` — sobre Marsala/Oliva, contraste `>= 4.5:1`):** `#F6D6D1`
- **Tinta Principal (`--ink-primary`):** `#170E0F`
- **Tinta Secundária (`--ink-secondary`):** `#382A2C`
- **Tinta sobre Escuro (`--ink-on-dark`):** `#FFFFFF` (`--ink-muted-on-dark`: `#F5ECEA`)
- **Fios & Controles (`--line-ink` / `--line-control`):** `rgba(34, 23, 24, 0.16)` para divisores editoriais; `rgba(34, 23, 24, 0.38)` para bordas de controles interativos (`>= 3:1` WCAG 1.4.11).

## Tipografia
- **Display & Citações Itálicas:** `Playfair Display` (`500`, `600`, `700` e itálico expressivo; espaçamento de segurança após `<em>` para evitar colisão de aspas).
- **Corpo, UI & Dados Tabulares:** `Manrope` (`400`, `500`, `600`, `700`; `tabular-nums` aplicado exclusivamente em `Manrope`).

## Regras Estritas de Craft
- **Zero eyebrows/kickers acima de títulos:** numerações romanas (`I.`, `II.`) ou ordinais (`01`–`03`, exclusivos de `#processo`) integram-se à linha do título ou à coluna lateral do índice, nunca empilhados como pílulas acima de `h2`/`h3`.
- **Zero repetição tripla:** `#sinais` funciona como **Espelho Interativo da Rotina** conectado diretamente ao `#checkin`, enquanto o díptico `#atuacao` explica o *como* clínico e estratégico de cada pilar.
- **Ícones de UI:** todos os SVGs funcionais padronizados em `stroke-width="1.5"` (apenas o monograma da marca utiliza peso óptico próprio `2.2`–`2.5`).
- **Acessibilidade & Mobile Floor:** todos os alvos interativos `>= 44×44px`; `:focus-visible` claro (`#F6F1EB`) em superfícies Marsala/Oliva; `scroll-padding-top: 5.5rem` para compensar o cabeçalho fixo; `<input type="radio">` nativos para navegação por setas.
