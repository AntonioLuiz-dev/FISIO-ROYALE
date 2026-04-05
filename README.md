# 🏥 Fisio Royale — Site Institucional

> Landing page premium para clínica multidisciplinar de fisioterapia, medicina estética, pilates e hidroginástica.

![Fisio Royale](./assets/logo2.png)

---

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Como Usar](#como-usar)
- [Personalização](#personalização)
  - [Logo](#logo)
  - [Fotos da Equipe](#fotos-da-equipe)
  - [Favicon](#favicon)
  - [Cores e Tipografia](#cores-e-tipografia)
  - [Textos e Conteúdo](#textos-e-conteúdo)
  - [WhatsApp e Links](#whatsapp-e-links)
  - [Mapa](#mapa)
- [Seções do Site](#seções-do-site)
- [Tecnologias](#tecnologias)
- [Responsividade](#responsividade)
- [Publicação (Deploy)](#publicação-deploy)
- [Manutenção](#manutenção)
- [Créditos](#créditos)

---

## Visão Geral

Site institucional / landing page da **Fisio Royale — Saúde e Bem Estar**, desenvolvido com HTML, CSS e JavaScript puros (sem frameworks ou dependências externas além das fontes do Google Fonts).

**Características principais:**
- ✅ Mobile-first e totalmente responsivo (320px–4K)
- ✅ Identidade visual fiel à marca (vinho + dourado + creme)
- ✅ Animações de entrada suaves com IntersectionObserver
- ✅ Navbar transparente com transição ao rolar
- ✅ Botão flutuante do WhatsApp com anel pulsante
- ✅ Fallback automático para imagens não encontradas
- ✅ Nenhuma dependência de JavaScript externo
- ✅ Fontes carregadas do Google Fonts (Cormorant Garamond + Jost)

---

## Estrutura do Projeto

```
fisio-royale/
│
├── index.html              ← Estrutura da página
├── style.css               ← Estilos e layout
├── script.js               ← Interatividade e animações
│
└── assets/
    ├── logo2.png           ← Logo principal (usada no header e footer)
    ├── favicon.ico         ← Favicon padrão
    ├── favicon-32x32.png   ← Favicon 32×32
    ├── favicon-16x16.png   ← Favicon 16×16
    ├── apple-touch-icon.png← Ícone para iOS
    │
    └── equipe/
        ├── nelson-beloni.jpg   ← Foto do fisioterapeuta fundador
        └── rafael-orige.jpg    ← Foto do médico
```

---

## Como Usar

### 1. Download / Clone

Baixe todos os arquivos e mantenha a estrutura de pastas exatamente como mostrada acima.

### 2. Abrir localmente

Basta abrir o arquivo `index.html` diretamente no navegador:

```bash
# Com VS Code e extensão Live Server:
# Clique com botão direito em index.html → "Open with Live Server"

# Ou abra diretamente:
open index.html       # macOS
start index.html      # Windows
xdg-open index.html   # Linux
```

### 3. Publicar

Veja a seção [Publicação (Deploy)](#publicação-deploy) abaixo.

---

## Personalização

### Logo

A logo é exibida no **header (navbar)** e no **footer**. Ambas apontam para o mesmo arquivo por padrão.

| Local       | Arquivo                   | Tamanho ideal |
|-------------|---------------------------|---------------|
| Header      | `assets/logo2.png`        | altura 44px   |
| Footer      | `assets/logo2.png`        | altura 40px   |

**Para trocar a logo:**
1. Substitua o arquivo `assets/logo2.png` pela sua logo
2. Ou edite o atributo `src` das tags `<img>` no `index.html`:

```html
<!-- HEADER — linha ~25 -->
<img src="./assets/SUA-LOGO.png" alt="Fisio Royale" class="nav-logo-img" ... />

<!-- FOOTER — linha ~280 -->
<img src="./assets/SUA-LOGO.png" alt="Fisio Royale" class="footer-logo-img" ... />
```

> **Dica:** Use PNG com fundo transparente para melhor resultado. Se a imagem não carregar, o texto "FISIO ROYALE" aparece automaticamente como fallback.

---

### Fotos da Equipe

As fotos aparecem na seção **Nossa Equipe** com efeito de zoom ao hover e overlay com nome/cargo.

| Profissional   | Arquivo esperado                        | Resolução recomendada |
|----------------|-----------------------------------------|-----------------------|
| Nelson Beloni  | `assets/equipe/nelson-beloni.jpg`       | 600 × 700 px          |
| Rafael Orige   | `assets/equipe/rafael-orige.jpg`        | 600 × 700 px          |

**Para adicionar as fotos:**
1. Crie a pasta `assets/equipe/` (se não existir)
2. Renomeie/copie as fotos com os nomes exatos acima
3. Salve e atualize o navegador

> **Enquanto as fotos não são adicionadas**, o site exibe automaticamente um placeholder elegante com as iniciais do profissional (NB / RO) em fundo vinho com borda dourada — sem quebrar o layout.

**Para alterar a posição do rosto na foto** (se o rosto estiver cortado), edite no `style.css`:
```css
.equipe-photo {
  object-position: center top; /* ajuste: top | center | 50% 20% etc */
}
```

---

### Favicon

Substitua os arquivos na pasta `assets/`:

| Arquivo                  | Tamanho | Uso                          |
|--------------------------|---------|------------------------------|
| `favicon.ico`            | 16+32px | Navegadores desktop          |
| `favicon-32x32.png`      | 32×32   | Aba do navegador             |
| `favicon-16x16.png`      | 16×16   | Aba em telas pequenas        |
| `apple-touch-icon.png`   | 180×180 | Atalho em iPhone/iPad        |

> **Ferramenta gratuita:** [realfavicongenerator.net](https://realfavicongenerator.net) — gera todos os tamanhos a partir de uma imagem.

---

### Cores e Tipografia

Todas as cores são variáveis CSS definidas no início do `style.css`. Para alterar o esquema de cores da clínica, edite apenas esta seção:

```css
/* style.css — linha ~10 */
:root {
  --burgundy:       #6B0F2B;   /* Vinho principal */
  --burgundy-deep:  #4A0A1E;   /* Vinho escuro (fundos) */
  --burgundy-mid:   #7D1535;   /* Vinho médio */
  --gold:           #C9A84C;   /* Dourado principal */
  --gold-light:     #E2C27D;   /* Dourado claro */
  --gold-pale:      #F5EAC8;   /* Dourado pálido */
  --cream:          #FAF5EE;   /* Creme (fundos claros) */
}
```

**Fontes utilizadas:**
| Fonte                  | Uso                              | Família         |
|------------------------|----------------------------------|-----------------|
| Cormorant Garamond     | Títulos, logos, destaques        | Serif elegante  |
| Jost                   | Corpo do texto, botões, labels   | Sans-serif limpa|

Para trocar as fontes, edite o `<link>` no `<head>` do `index.html` e a variável `--font-display` / `--font-body` no CSS.

---

### Textos e Conteúdo

Todos os textos estão diretamente no `index.html` e são fáceis de localizar. Cada seção está comentada com `<!-- ═══ NOME DA SEÇÃO ═══ -->`.

**Principais áreas de texto:**

| Seção        | O que editar                                          |
|--------------|-------------------------------------------------------|
| Hero         | Título, subtítulo, descrição (~linha 55–75)           |
| Sobre        | Texto da clínica, pilares (~linha 95–130)             |
| Serviços     | Título, descrição e tags de cada serviço              |
| Equipe       | Nome, cargo, biografia e tags de cada profissional    |
| Promoções    | Preços, descrições e CTAs das promoções               |
| Contato      | Endereço, WhatsApp, Instagram                         |
| Footer       | Texto de copyright, créditos                         |

---

### WhatsApp e Links

O número de WhatsApp aparece em **5 lugares** no site. Para alterar todos de uma vez, use **Localizar e substituir** no seu editor:

- **Buscar:** `5521991340078`
- **Substituir:** `55DDNÚMERO` (ex: `5521999998888`)

O formato correto é: `55` + DDD + número (sem espaços, traços ou parênteses).

**Instagram:** localize `@fisioroyale` e `instagram.com/fisioroyale` e substitua pelo @ correto.

---

### Mapa

O mapa do Google está na seção de Contato como um `<iframe>`. Para gerar o embed correto do endereço real:

1. Acesse [maps.google.com](https://maps.google.com)
2. Pesquise o endereço da clínica
3. Clique em **Compartilhar → Incorporar um mapa**
4. Copie o código `<iframe ...>`
5. Substitua o `src` do iframe existente no `index.html` (~linha 260)

---

## Seções do Site

| # | Seção         | ID CSS        | Descrição                                              |
|---|---------------|---------------|--------------------------------------------------------|
| 1 | Hero          | `#hero`       | Capa com título, subtítulo e CTAs principais           |
| 2 | Quem Somos    | `#sobre`      | Apresentação da clínica e pilares institucionais       |
| 3 | Serviços      | `#servicos`   | Grid com 6 serviços oferecidos                         |
| 4 | Equipe        | `#equipe`     | Cards com foto e bio dos profissionais                 |
| 5 | Promoções     | `#promocoes`  | Ofertas de inauguração e combos especiais              |
| 6 | Contato       | `#contato`    | Endereço, WhatsApp, Instagram e mapa                   |
| — | Footer        | —             | Logo, links e créditos                                 |
| — | FAB WhatsApp  | —             | Botão flutuante fixo para contato rápido               |

---

## Tecnologias

| Tecnologia         | Versão   | Uso                                    |
|--------------------|----------|----------------------------------------|
| HTML5              | —        | Estrutura semântica                    |
| CSS3               | —        | Layout, animações, variáveis           |
| JavaScript (ES6+)  | —        | Interatividade, scroll, IntersectionObserver |
| Google Fonts       | —        | Cormorant Garamond + Jost              |
| CSS Grid & Flexbox | —        | Layout responsivo                      |

**Sem frameworks, sem dependências, sem build step.** Funciona com um simples abrir do `index.html`.

---

## Responsividade

O site é **mobile-first** com 3 breakpoints:

| Breakpoint   | Largura     | Comportamento                                      |
|--------------|-------------|--------------------------------------------------|
| Mobile       | ≤ 480px     | Layout em coluna única, hero compacto             |
| Tablet       | ≤ 768px     | Menu hambúrguer, grids em 1 coluna, mapa abaixo  |
| Desktop      | ≤ 1024px    | Grid de serviços em 2 colunas                     |
| Wide         | > 1024px    | Layout completo, grids em 3 colunas               |

Testado nos navegadores: Chrome, Firefox, Safari, Edge (versões modernas).

---

## Publicação (Deploy)

Por ser um site estático (sem backend), pode ser publicado em qualquer serviço de hospedagem:

### Opção 1 — Hospedagem compartilhada (cPanel)
1. Acesse o **Gerenciador de Arquivos** do seu cPanel
2. Navegue até `public_html/`
3. Faça upload de todos os arquivos mantendo a estrutura de pastas
4. Acesse pelo domínio configurado

### Opção 2 — Vercel (gratuito)
```bash
npm i -g vercel
vercel
```

### Opção 3 — Netlify (gratuito)
1. Acesse [netlify.com](https://netlify.com)
2. Arraste a pasta do projeto para a área de deploy
3. Pronto — URL gerada automaticamente

### Opção 4 — GitHub Pages (gratuito)
1. Crie um repositório no GitHub
2. Faça push dos arquivos
3. Ative o GitHub Pages nas configurações do repositório

> **Domínio personalizado:** Após publicar, configure um domínio como `fisioroyale.com.br` pelo painel do seu provedor de hospedagem ou DNS.

---

## Manutenção

### Atualizar promoções
Edite os `<div class="promo-card">` na seção `#promocoes` do `index.html`.

### Adicionar novo profissional à equipe
1. Copie um bloco `<div class="equipe-card">` completo
2. Altere nome, cargo, texto e iniciais do placeholder
3. Adicione a foto em `assets/equipe/nome-sobrenome.jpg`
4. Atualize o `src` da tag `<img>` no novo card

### Alterar preços
Localize os elementos com classe `.price-main`, `.price-old`, `.price-parcel` e edite o texto.

---

## Créditos

| Papel              | Nome / Empresa              |
|--------------------|-----------------------------|
| Cliente            | Fisio Royale                |
| Desenvolvimento    | AL Desenvolvimento Web      |
| Design / Identidade| Fisio Royale (material fornecido) |
| Fontes             | Google Fonts                |

---

<div align="center">
  <strong>Fisio Royale — Saúde e Bem Estar</strong><br/>
  Av. Roberto Silveira, 2255 — Limeira, Piabeta — Magé/RJ<br/>
  📞 <a href="https://wa.me/5521991340078">(21) 99134-0078</a> &nbsp;|&nbsp;
  📸 <a href="https://instagram.com/fisioroyale">@fisioroyale</a>
</div>
