# Layout - MetrikaPRO Landing Page

Especificacao completa de todas as secoes da pagina.

---

## Design System (Extraido do Design Aprovado)

### Paleta de Cores (Azul Profundo Elegante)
- `--primary`: #1E3A8A (azul marinho profundo)
- `--primary-mid`: #2563EB (azul medio para gradientes)
- `--primary-hover`: #1E40AF (azul hover)
- `--primary-light`: rgba(30, 58, 138, 0.06) (azul fundo badges)
- `--primary-glow`: rgba(37, 99, 235, 0.12) (glow sutil)
- `--bg`: #F7F8FB (fundo geral, tom neutro frio)
- `--white`: #FFFFFF (fundo cards/secoes)
- `--text-main`: #0C1222 (texto principal, quase preto)
- `--text-secondary`: #374151 (texto secundario mais forte)
- `--text-muted`: #6B7280 (texto auxiliar)
- `--text-light`: #9CA3AF (texto discreto/labels)
- `--border`: #E5E7EB (bordas)
- `--border-subtle`: #F0F1F3 (bordas muito sutis)
- `--green`: #059669 (positivo/sucesso, tom mais escuro e elegante)
- `--green-bg`: rgba(5, 150, 105, 0.08)
- `--red`: #DC2626 (negativo)
- `--red-bg`: rgba(220, 38, 38, 0.08)
- `--ai-bg`: rgba(30, 58, 138, 0.04) (fundo cards IA)
- `--ai-border`: rgba(30, 58, 138, 0.08) (borda cards IA)

### Font Pairing
- **Headings:** Clash Display (fontshare), weights: 500, 600, 700
- **Body:** Inter (Google Fonts), weights: 400, 500, 600
- NUNCA mudar essas fontes ao longo da pagina

### Espacamento Base
- Container: max-width 1180px, padding 0 24px
- Border-radius padrao: 10px
- Border-radius cards grandes: 16px
- Transicao global: 280ms cubic-bezier(0.4, 0, 0.2, 1)

### Principio Visual
- Elementos discretos, nunca gritantes. Sombras layered e sutis.
- Botoes menores e mais compactos. Textos 1px menores no geral.
- Badge do hero: fundo branco com borda sutil e dot verde pulsante (nao fundo azul vibrante).
- Titulo hero: span em destaque usa background-clip gradient (#1E3A8A -> #2563EB), nao cor solida.
- Dots do mockup: cores reais (vermelho, amarelo, verde), nao cinza.

---

## Secao 0: Header (Sticky)

### Arquetipo e Constraints
- Arquetipo: Sticky Header
- Constraints: Glassmorphism (Efeitos), Fixed Element (Layout)
- Justificativa: Header transparente com blur cria profundidade sem pesar

### Conteudo
- Logo: "Metrika" (--text-main) + "PRO" (--primary)
- Links: "Funcionalidades", "Precos"
- Botoes: "Entrar" (outline), "Comecar Gratis" (primary)

### Layout
- height: 64px, display: flex, align-items: center
- position: sticky, top: 0, z-index: 100
- Logo a esquerda, nav-links a direita com gap: 8px (links com padding interno)

### Tipografia
- Logo: Clash Display, 20px, weight 700, letter-spacing -0.03em
- Links: Inter, 13px, weight 500, color --text-muted, padding 8px 14px, border-radius 8px
- Botao Entrar: Inter, 13px, weight 500, btn-ghost (border 1px solid --border)
- Botao Primary: Inter, 13px, weight 500

### Cores e Efeitos
- Background: rgba(247, 248, 251, 0.9)
- backdrop-filter: blur(16px)
- border-bottom: 1px solid var(--border-subtle)

---

## Secao 1: Hero

### Arquetipo e Constraints
- Arquetipo: Split Assimetrico (60/40 texto/visual)
- Constraints: Headline >150px (Tipografia), Shadow Depth (Camadas), Hover Lift (Interacao)
- Justificativa: Split assimetrico cria hierarquia clara entre copy persuasiva e prova visual do produto

### Conteudo
- Badge: "Inteligencia Artificial 24/7"
- H1: "O analista de marketing que trabalha" + span accent "enquanto voce dorme"
- Subtitulo: "De 'nao sei onde esta o problema' para 'sei exatamente o que fazer' em 5 minutos. Pare de queimar dinheiro e escale seu ROAS hoje."
- CTA: "Comecar 7 Dias Gratis"
- Micro-copy: "Sem compromisso . Cancele a qualquer momento"

### Layout
- padding: 72px 0 100px, min-height: calc(100vh - 64px), display: flex, align-items: center
- display: grid, grid-template-columns: 1fr 1.1fr, gap: 64px, align-items: center
- Texto a esquerda, mockup a direita

### Tipografia
- Badge: Inter, 12px, weight 500, color --text-secondary, fundo --white, border 1px solid --border, shadow 0 1px 3px rgba(0,0,0,0.04), dot verde pulsante a esquerda
- H1: Clash Display, clamp(38px, 4.5vw, 56px), weight 600, line-height 1.08, letter-spacing -0.025em
- H1 span: background gradient linear 135deg --primary para --primary-mid, -webkit-background-clip text, -webkit-text-fill-color transparent
- Subtitulo: Inter, 15px, weight 400, color --text-muted, line-height 1.7, max-width 440px
- CTA: Inter, 14px, weight 600, com seta SVG a direita que desliza 3px no hover
- Micro-copy: Inter, 11px, weight 400, color --text-light, letter-spacing 0.01em

### Elemento Visual: Dashboard Mockup
- Container: background --white, border-radius 16px, border 1px solid --border
- box-shadow layered: 0 1px 2px rgba(0,0,0,0.03), 0 4px 12px rgba(0,0,0,0.04), 0 16px 40px rgba(0,0,0,0.04)
- Header do mockup: padding 12px 16px, background --bg, border-bottom 1px solid --border-subtle
  - 3 dots: 8px circles com cores reais (vermelho #FCA5A5, amarelo #FCD34D, verde #6EE7B7), gap 5px
  - URL bar: background --white, border 1px solid --border-subtle, border-radius 6px, font-size 10px, weight 500, letter-spacing 0.01em
- Body do mockup: padding 24px
  - Stats Row: grid 3 colunas (Faturamento R$47.832 +18%, ROAS 5.08 +12%, CPA R$18,40 -8%)
  - Chart: 7 barras, flex, gap 8px, height 80px
  - AI Tip: padding 12px 14px, background --ai-bg, border 1px solid --ai-border, border-radius 8px

### Animacoes
- Hero NAO tem animacao de entrada (regra do projeto)
- Barras do chart: animacao pos-carregamento, scaleY de 0 para valor final, 800ms cubic-bezier(0.34, 1.56, 0.64, 1), stagger 100ms cada barra, delay inicial 500ms
- Badge IA: pulse sutil no icone, opacity 0.6 -> 1, 2s infinite ease-in-out

---

## Resumo dos Arquetipos

| Secao | Arquetipo | Constraints |
|-------|-----------|-------------|
| Header | Sticky Header | Glassmorphism, Fixed Element |
| Hero | Split Assimetrico | Headline >150px, Shadow Depth, Hover Lift |
| Integracoes | Balanced | Stagger, Hover Lift |
| Beneficios | Bento Box | Overlap Elements, Hover Lift, Gradiente Linear |
| Dashboard | Split Vertical | Counter Animation, Selective Color, Sticky Element |
| Como Funciona | Scroll Storytelling | Stagger, Diagonal Divider, Selective Color |
| Planos | Floating Cards | Hover Lift, Selective Color, Scale In |
| CTA Final | Isolated Element | Gradiente Radial, Breathe Loop |
| Rodape | Minimal | Monocromatico |
