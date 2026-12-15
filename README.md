# Sites Demonstrativos

Repositório com sites demonstrativos para apresentação comercial.

## Projetos

### 🎨 Studio Aurora — Salão de Beleza Premium
**Localização:** `studio-aurora/`
- Site one-page mobile-first para salão em Linhares/ES
- Agendamento em 4 etapas com confirmação via WhatsApp
- Painel administrativo demonstrativo (`painel.html`)
- Stack: HTML, CSS, JS puros (sem frameworks)
- Acessibilidade WCAG AA, SEO local, Schema.org HairSalon

### 🍕 João Pizzaria
**Localização:** `joao-pizzaria/`
- Site institucional para pizzaria
- Stack: HTML, CSS, JS puros

---

## Deploy no Render

Cada projeto pode ser deployado independentemente como **Static Site** no Render:

1. Conecte este repositório
2. Configure cada projeto:
   - **Build Command:** (vazio — são arquivos estáticos)
   - **Publish Directory:** `studio-aurora` ou `joao-pizzaria`
3. O Render servirá o `index.html` automaticamente

---

## Estrutura
```
SitesDemonstrativos/
├── README.md
├── studio-aurora/
│   ├── index.html
│   ├── painel.html
│   ├── styles.css
│   ├── script.js
│   └── assets/
└── joao-pizzaria/
    ├── index.html
    ├── styles.css
    ├── script.js
    └── assets/
```