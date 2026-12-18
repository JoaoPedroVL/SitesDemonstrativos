# VidaPet — Hospital Veterinário 24h

Site demonstrativo de um hospital veterinário fictício em Linhares/ES, com o site institucional
one-page e um painel da recepção para apresentação comercial.

## Páginas

- `index.html`: site one-page com emergência 24h em destaque, hero com alternador cão/gato,
  agendamento rápido, serviços, wizard de agendamento em 4 etapas, estrutura, equipe, depoimentos,
  localização com mapa, FAQ e rodapé.
- `painel.html`: prévia do painel da recepção com agenda do dia, filtros por status, busca, fila de
  emergência e lembretes de vacina.

## Recursos

- HTML, CSS e JavaScript puros, sem frameworks nem build step.
- Fontes Baloo 2 e Manrope auto-hospedadas em `assets/fonts/`.
- Layout responsivo de 360px ao desktop, foco visível, alvos de toque de 44px e suporte a
  `prefers-reduced-motion`.
- Links de WhatsApp e dados de contato **fictícios**, com avisos de demonstração no site e no painel.
- Imagens ilustrativas e cartões Open Graph próprios.

**Demonstração:** https://joaopedrovl.github.io/SitesDemonstrativos/vidapet/

## Como visualizar

Abra `index.html` diretamente ou, para carregar as fontes via HTTP, execute na raiz do projeto:

```bash
python -m http.server 8765
```

E acesse `http://127.0.0.1:8765/index.html` (painel em `/painel.html`).

## Deploy

O projeto é estático e pode ser publicado em qualquer hospedagem de arquivos. No Render, use um
**Static Site** com **Publish Directory** `vidapet`.

## Contexto

- `PRODUCT.md`: objetivo, público e suposições do projeto.
- `DESIGN.md`: direção visual, tokens, decisões de interface, acessibilidade e proveniência das
  imagens.

Todos os nomes, profissionais, tutores, pets, depoimentos, endereço e telefone são fictícios.
