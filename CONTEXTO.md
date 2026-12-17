# Contexto do Projeto — Psicóloga Renata Oliveira (`CRP 13/14591`)

Documento de contextualização técnica, editorial e operacional do site da **Psicóloga Renata Oliveira**, estruturado para consulta rápida de decisões, ativos, pendências com a cliente e manutenção.

- **Repositório GitHub:** `https://github.com/Gabrielc476/psirenataoliveira.git` (branch `main`)
- **Stack:** HTML5, CSS3 e JavaScript Vanilla (sem dependências de build — pronto para deploy estático na Vercel ou abertura direta)
- **Instagram oficial:** `@psi.renataoliveira` (`https://instagram.com/psi.renataoliveira`)

---

## 1. Sobre a Cliente e Posicionamento

- **Profissional:** Renata Oliveira — Psicóloga Clínica (`CRP 13/14591`)
- **Abordagem clínica:** Terapia Cognitivo-Comportamental (**TCC**) aliada à **vivência na área organizacional**
- **Público-alvo principal:** Profissionais corporativos de alta demanda e sobrecarga (28 a 50 anos): banqueiros, gerentes, coordenadores, diretores e especialistas
- **Frentes de atuação:**
  1. **Psicoterapia Clínica (TCC):** sobrecarga de trabalho, pressão por resultado, estresse laboral, burnout, ansiedade de liderança, síndrome do impostor, dificuldade de desligar e conflitos entre trabalho e família.
  2. **Mentoria de Carreira & Orientação Profissional:** *"Para crescer sem se perder de si"* — transição para liderança, orientação vocacional/profissional, posicionamento executivo, mudanças de rota e preparação para aposentadoria.
  3. **Atuação para Empresas:** palestras organizacionais e ações de saúde mental no trabalho coletivo alinhadas à **NR-1**.

---

## 2. Estrutura de Arquivos

```text
clientes/psi renata oliveira/
├── index.html          # Estrutura semântica completa, SEO, JSON-LD e textos da página
├── css/
│   └── styles.css      # Design system, paleta oficial, tipografia e responsividade
├── js/
│   ├── config.js       # Configuração central (bio, contatos, chaves modulares e caminhos de assets)
│   └── app.js          # Check-in Silencioso, conexão #sinais -> #checkin, FAQ, menu e barra mobile
├── assets/
│   ├── renata-hero.jpg         # Retrato principal do Hero (luz natural)
│   ├── renata-sobre.jpg        # Retrato da seção Sobre (poltrona com caneca rosa)
│   ├── simbolo-vinho.svg       # Símbolo oficial (header)
│   ├── simbolo-creme.svg       # Símbolo oficial (fechamento)
│   └── padrao-planta-creme.png # Marca d'água sutil nas faixas escuras
├── CONTEXTO.md         # Este documento de contexto
├── PRODUCT.md          # Escopo de produto e requisitos éticos (CFP)
├── DESIGN.md           # Direção visual e sistema de cores/tipografia
├── .gitignore          # Ignora pastas pesadas/backup locais
├── Renata Oliveira/    # [IGNORADA NO GIT] Pasta bruta recebida do Google Drive (Manual PDF, 18 fotos, arquivos de gráfica)
└── versao-original/    # [IGNORADA NO GIT] Backup local da v1 do protótipo
```

---

## 3. Identidade Visual Aplicada (Manual Studio Cothan + Preferências Aprovadas)

- **Paleta oficial do Manual da Marca:**
  - Amora / Vinho (Principal): `#763D46` (`--brand-wine`) e `#52272E` (`--brand-wine-deep`)
  - Oliva (Carreira): `#626121` (`--brand-olive`) e `#434214` (`--brand-olive-deep`)
  - Rosa (Apoio / Acento): `#C38784` (`--brand-terracotta`)
- **Superfícies:** Base clara em porcelana (`#FAF8F7`), névoa rosada sutil (`#F3ECEA`) e cards brancos (`#FFFFFF`) — mantendo alto contraste (`#170E0F` / `#382A2C` no claro e `#FFFFFF` no escuro) e evitando fundos beges pesados.
- **Tipografia oficial (Google Fonts):**
  - Títulos: `DM Serif Display`
  - Corpo e UI: `Work Sans` (`17px` base)
  - Destaque pontual: `Parisienne` (usada apenas na expressão *"de si"* no fechamento, seguindo a regra do Manual)

---

## 4. Fluxo da Página e Mecânicas Interativas

1. **Header fixo:** Símbolo oficial + nome/CRP + links de navegação + CTA *"Preparar 1º contato"*.
2. **Hero (`#inicio`):** Headline *"Sua carreira importa. Você também."* + foto real + metadados éticos (`Sigilo ético (CFP)`, `TCC · CRP 13/14591`).
3. **Espelho da Rotina (`#sinais`):** 6 cards interativos conectados ao estado do Check-in (`0 de 3 sinais selecionados`, sem duplicar seleção).
4. **Díptico de Atuação (`#atuacao`):** Colunas full-bleed Amora (Psicoterapia TCC) × Oliva (Mentoria & Orientação) + **Faixa Corporativa compacta (NR-1 & Palestras)** cujo botão seleciona automaticamente *Carreira & Mentoria* e o chip de NR-1 no Check-in.
5. **Como Funciona (`#processo`):** Passo a passo 01–03 sem burocracia e com protagonismo do paciente.
6. **Sobre Renata Oliveira (`#sobre`):** Foto na poltrona com selo pill compacto (`CRP 13/14591 · TCC · Vivência Organizacional`) e texto alinhado ao Manual (*"Séria sem ser engessada. Acolhedora sem ser infantil."*).
7. **Check-in Silencioso (`#checkin`):**
   - Escolha da frente via `<input type="radio">` nativo (`Psicoterapia Clínica`, `Carreira & Mentoria`, `Ainda quero avaliar`).
   - **Modo 1º contato discreto** (oculta os chips de contexto, mas mantém o seletor de turno ativo).
   - Limite explícito de até 3 pontos por frente e `<textarea>` editável com prévia em tempo real.
   - Trava de segurança automática: enquanto `whatsappNumber` em `js/config.js` estiver como placeholder (`5583999999999`), o botão fica em **modo protótipo** sem abrir link quebrado.
8. **Dúvidas Frequentes (`#duvidas`) + Fechamento + Rodapé Ético CFP:** Acordeão FAQ, fechamento em Amora com *"Equilíbrio também se constrói."* e aviso ético obrigatório com links diretos para **CVV (188)** e **SAMU (192)**.

---

## 5. Pendências Aguardando Confirmação da Renata

Por rigor ético e precisão, informações operacionais não confirmadas foram **removidas da interface** e mantidas desativadas em `js/config.js` até retorno da cliente:

1. **WhatsApp oficial (`contact.whatsappNumber`):** No cartão de visita do Manual (pág. 19) consta `(11) 98243-7923`, mas como o CRP 13 é da Paraíba, falta confirmar se esse número é real ou fictício de mockup.
2. **Modalidade de atendimento (`features.onlineService` / `features.inPersonService`):** Confirmar se atende 100% on-line e/ou presencial (e qual cidade/bairro).
3. **Duração, frequência e horários (`professional.scheduleWindow`):** Confirmar duração da sessão e dias/turnos de atendimento antes de exibir no `#processo`.
4. **Reembolso / NF (`features.reimbursementInvoice`):** Confirmar se emite recibo/nota fiscal para reembolso em plano de saúde antes de reativar no site e no FAQ.

---

## 6. Como Atualizar Após o Retorno da Cliente

1. Editar `js/config.js` (preencher `whatsappNumber`, ajustar `features` para `true` conforme confirmado e preencher `scheduleWindow` / `inPersonCity` se aplicável).
2. Se for reexibir informações de duração/frequência no `#processo` ou pergunta de reembolso/on-line no `#duvidas`, atualizar os respectivos blocos em `index.html`.
3. Validar localmente e enviar para o repositório:
   ```powershell
   git add .
   git commit -m "chore: ativa dados operacionais confirmados pela cliente"
   git push origin main
   ```
