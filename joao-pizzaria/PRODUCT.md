# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Moradores da região de São Paulo que decidem o jantar à noite, muitas vezes no celular, comparando sabor, entrega e confiança antes de pedir. Também famílias que procuram um lugar aconchegante para comer no salão.

## Product Purpose

Site institucional e vitrine de cardápio da João Pizzaria, pizzaria artesanal com forno a lenha. Existe para transformar desejo em pedido: apresentar a pizza, provar o cuidado artesanal e levar ao cardápio ou ao WhatsApp em poucos segundos.

## Positioning

Pizza napolitana de fermentação natural de 48 horas, assada a 450 °C em forno a lenha por 90 segundos, com ingredientes importados selecionados (San Marzano DOP, muçarela de búfala, prosciutto di Parma).

## Operating Context

Pedidos pelo WhatsApp, telefone e apps de delivery (iFood, Uber Eats, Rappi). Retirada no local. Funcionamento de terça a domingo, à noite. O site é estático (HTML, CSS, JS) e será hospedado em servidor simples.

## Capabilities and Constraints

Cardápio com filtros por categoria, galeria/lightbox, depoimentos em slider, contadores animados, formulário não existe (pedido só por WhatsApp/telefone). Conteúdo em português do Brasil. Sem backend, sem banco de dados. Vídeo fornecido pelo cliente em `assets/video/pizza-scroll.mp4` (4 s, 60 fps, 1080p) usado como animação controlada por scroll.

## Brand Commitments

Nome "João Pizzaria"; tom artesanal, caloroso e direto; tradição italiana desde 2004. Paleta fornecida pelo cliente em `cores.png`: verde #2D5F4D, azul #232F5D, coral #EA524A, creme #FFF9E1, grafite #333333. Referência de nível de acabamento: pizza4ps.com.

## Evidence on Hand

- `cores.png` — paleta aprovada pelo cliente.
- `assets/video/pizza-scroll.mp4` — vídeo de pizza no slate, fatiada e se movendo, todos os frames keyframe (bom para scrubbing).
- Frames extraídos em `assets/img/`.
- Cardápio, preços, horários e depoimentos vieram do site anterior.

## Product Principles

1. O desejo vem antes da informação: mostrar a pizza em movimento e só então explicar.
2. Artesanal é concreto: 48 h, 450 °C, 90 s, ingredientes nomeados.
3. Pedir tem que ser óbvio em qualquer ponto da página.
4. O celular é o salão principal: tudo legível e acionável com o polegar.

## Accessibility & Inclusion

Navegação por teclado, foco visível, contraste alto, respeito a `prefers-reduced-motion`, vídeo sem áudio e com alternativa estática.
