# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Estático: HTML, CSS e JavaScript puro, sem frameworks nem build step. Publicação prevista em subpasta do GitHub Pages.

## Users

- Tutores de cães e gatos em Linhares/ES que precisam de atendimento veterinário, sobretudo em emergências noturnas ou de madrugada, muitas vezes pelo celular e com pouca tolerância a espera ou ruído visual.
- Donos de pets que querem agendar consultas, vacinas, exames, cirurgias ou banho e tosa pelo WhatsApp.
- Equipe de recepção do hospital (no painel demonstrativo), que precisa enxergar a agenda do dia, a fila de emergência e os lembretes de vacina.

## Product Purpose

Apresentar o hospital veterinário fictício VidaPet, levar o tutor a falar com o hospital pelo WhatsApp com contexto suficiente (serviço, espécie, período e nome do pet) e demonstrar, no painel, o sistema de recepção que a LaCode pode vender junto com o site. Sucesso = emergência acionável em menos de 2 segundos, agendamento concluído com mensagem completa e percepção de produto real no painel.

## Positioning

Projeto demonstrativo de portfólio da LaCode: um site de hospital veterinário 24h com identidade bordô acolhedora e um sistema de recepção fictício que poderia ser vendido como upsell.

## Operating Context

- Uso principal no celular, potencialmente às 3h da manhã, com o pet passando mal.
- O WhatsApp é o canal de conversão; o site monta mensagens pré-preenchidas e abre `wa.me`.
- O painel é uma prévia estática com dados fictícios e interações leves de interface.

## Capabilities and Constraints

- Página única `index.html` e página `painel.html`, com CSS e JS compartilhados.
- Agendamento em quatro etapas no site: serviço, espécie, período e nome do pet, com prévia da mensagem.
- WhatsApp fictício `(27) 99999-0000` (`wa.me/5527999990000`).
- Endereço fictício em Linhares/ES; mapa genérico da cidade.
- Barra de emergência fixa e visível sem rolagem no celular.
- Sem backend, sem dados reais de tutores, pets, profissionais ou negócio.
- Acessibilidade AA, foco visível, alvos de toque de no mínimo 44px e suporte a movimento reduzido.
- Pronto para subpasta do GitHub Pages: caminhos relativos.

## Brand Commitments

- Nome e assinatura: "VidaPet — Hospital Veterinário 24h", em Linhares/ES.
- Paleta obrigatória: bordô `#71161F` dominante; creme `#F2E4C9`; turquesa `#19B8C6` como acento pontual; greige `#C9BFB1`; cinza pedra `#6F7378`.
- Títulos arredondados e amigáveis (Baloo 2) e texto em Manrope.
- Clima premium e acolhedor, sem azul clínico frio.
- Faixa demonstrativa visível no topo das duas páginas e crédito à LaCode no rodapé.
- Direção visual do hero fixada pelo briefing: cartão bordô de cantos amplos, palavra gigante em creme atrás do animal, cão/cat recortado à frente, CTA em pílula no canto inferior esquerdo e alternador cão/gato no canto inferior direito, com troca de fundo para petróleo no estado gato.

## Evidence on Hand

- Nenhuma foto, logo, telefone, endereço, depoimento ou profissional real.
- Toda imagem, equipe, depoimento e dado do painel é ilustrativo/fictício e deve ser rotulado como exemplo demonstrativo.
- Fontes e imagens ficam em `assets/`.

## Product Principles

1. Emergência primeiro: o caminho para pedir ajuda nunca depende de rolar ou descobrir o menu.
2. Menos atrito para converter: cada escolha do tutor vira uma mensagem de WhatsApp completa e pronta para enviar.
3. Acolhimento premium: bordô, creme e tipografia arredondada transmitem cuidado humano, não frieza clínica.
4. Demonstração honesta: nada aqui deve se passar por negócio real; toda ficção é visível e inequívoca.
5. Produto de portfólio: o painel parece software de verdade, com hierarquia, estados e dados coerentes.

## Accessibility & Inclusion

- Contraste AA (texto normal ≥ 4.5:1; texto grande ≥ 3:1), inclusive turquesa sobre bordô e texto escuro sobre turquesa.
- Navegação por teclado, foco visível, landmarks semânticos, rótulos e mensagens de status.
- Alvos de toque ≥ 44px e layout mobile-first de 360px ao desktop.
- Respeito a `prefers-reduced-motion`.

## Assumptions

- O briefing foi tratado como especificação completa; não houve rodada adicional de perguntas.
- Nomes de profissionais, tutores, pets, valores de painel, endereço e textos de depoimentos foram autorados como ficção demonstrativa.
- O horário de referência do painel é quinta-feira, 17 de dezembro de 2026.
