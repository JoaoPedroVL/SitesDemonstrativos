# João Pizzaria - Site Institucional

Site responsivo para a João Pizzaria, inspirado no design da Pizza 4P's.

## 📁 Estrutura do Projeto

```
D:\programas\
├── index.html          # Página principal
├── styles.css          # Estilos (CSS Custom Properties, Mobile First)
├── script.js           # JavaScript vanilla (ES6+)
├── favicon.svg         # Favicon vetorial
├── README.md           # Este arquivo
└── images/             # Pasta para todas as imagens
```

## 🖼️ Imagens Necessárias

Coloque as seguintes imagens na pasta `images/` com os nomes exatos abaixo:

### Hero Section
| Arquivo | Descrição | Dimensões Sugeridas |
|---------|-----------|---------------------|
| `hero-principal.jpg` | **Foto principal do hero** - Ambiente interno da pizzaria ou pizza saindo do forno (foto de destaque) | 1920x1080px |
| `hero-pizza-margherita.jpg` | **Foto secundária do hero** - Close de uma pizza margherita perfeita saindo do forno | 800x800px |

### Sobre Nós
| Arquivo | Descrição | Dimensões Sugeridas |
|---------|-----------|---------------------|
| `sobre-ambiente-interno.jpg` | **Foto principal** - Salão da pizzaria com mesas, forno a lenha visível | 800x600px |
| `sobre-forno-lenha.jpg` | **Foto secundária** - Close do forno a lenha em funcionamento com brasas | 400x400px |
| `sobre-ingredientes-frescos.jpg` | **Foto terciária** - Ingredientes frescos (tomates San Marzano, manjericão, queijo, farinha) | 400x400px |

### Cardápio (uma por pizza)
| Arquivo | Pizza | Dimensões Sugeridas |
|---------|-------|---------------------|
| `cardapio-margherita.jpg` | Margherita | 400x250px |
| `cardapio-pepperoni.jpg` | Pepperoni | 400x250px |
| `cardapio-calabresa.jpg` | Calabresa | 400x250px |
| `cardapio-portuguesa.jpg` | Portuguesa | 400x250px |
| `cardapio-joao-especial.jpg` | João Especial | 400x250px |
| `cardapio-quattro-formaggi.jpg` | Quattro Formaggi | 400x250px |
| `cardapio-funghi-trufado.jpg` | Funghi Trufado | 400x250px |
| `cardapio-burrata-parma.jpg` | Burrata & Parma | 400x250px |
| `cardapio-vegetariana.jpg` | Vegetariana | 400x250px |
| `cardapio-caprese.jpg` | Caprese | 400x250px |
| `cardapio-espinafre-ricota.jpg` | Espinafre & Ricota | 400x250px |
| `cardapio-nutella-morango.jpg` | Nutella & Morangos | 400x250px |
| `cardapio-doce-leite-banana.jpg` | Doce de Leite & Banana | 400x250px |
| `cardapio-romeu-julieta.jpg` | Romeu e Julieta | 400x250px |
| `cardapio-refrigerante.jpg` | Refrigerantes | 400x250px |
| `cardapio-suco.jpg` | Sucos Naturais | 400x250px |
| `cardapio-cerveja.jpg` | Cervejas | 400x250px |
| `cardapio-agua.jpg` | Água Mineral | 400x250px |

### Galeria
| Arquivo | Descrição | Dimensões Sugeridas |
|---------|-----------|---------------------|
| `galeria-pizza-pepperoni.jpg` | Pizza pepperoni com borda perfeita (item grande) | 800x600px |
| `galeria-pizza-margherita.jpg` | Pizza margherita com manjericão fresco (item alto) | 400x800px |
| `galeria-ambiente-clientes.jpg` | Salão com clientes jantando | 400x400px |
| `galeria-pizzaiolo-forno.jpg` | Pizzaiolo colocando pizza no forno | 400x400px |
| `galeria-pizza-quatro-queijos.jpg` | Pizza quatro queijos derretendo | 400x400px |
| `galeria-pizza-nutella.jpg` | Pizza de Nutella com morangos | 400x400px |

### Depoimentos (fotos dos clientes)
| Arquivo | Cliente | Dimensões Sugeridas |
|---------|---------|---------------------|
| `depoimento-maria-silva.jpg` | Maria Silva | 200x200px |
| `depoimento-carlos-eduardo.jpg` | Carlos Eduardo | 200x200px |
| `depoimento-ana-paula.jpg` | Ana Paula | 200x200px |

### CTA Section
| Arquivo | Descrição | Dimensões Sugeridas |
|---------|-----------|---------------------|
| `cta-forno-brasas.jpg` | Foto atmosférica do forno a lenha com brasas (background) | 1920x1080px |

### Contato
| Arquivo | Descrição | Dimensões Sugeridas |
|---------|-----------|---------------------|
| `contato-fachada.jpg` | Fachada da pizzaria (para área do mapa) | 800x600px |

## 🚀 Como Executar

1. Abra o arquivo `index.html` diretamente no navegador
2. Ou use um servidor local:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (npx)
   npx serve
   
   # PHP
   php -S localhost:8000
   ```
3. Acesse `http://localhost:8000`

## ✨ Funcionalidades Implementadas

- ✅ **Totalmente Responsivo** - Mobile First, breakpoints em 1024px, 768px, 480px
- ✅ **Menu Mobile** - Hamburger menu com animação
- ✅ **Botão WhatsApp Flutuante** - Com animação de pulso e tooltip
- ✅ **Cardápio Filtrável** - Por categorias (Tradicionais, Especiais, Vegetarianas, Doces, Bebidas)
- ✅ **Galeria com Lightbox** - Navegação por teclado, swipe no mobile
- ✅ **Slider de Depoimentos** - Auto-scroll, dots, navegação por toque
- ✅ **Contadores Animados** - Na seção Hero (IntersectionObserver)
- ✅ **Animações de Scroll** - Fade-in-up com IntersectionObserver
- ✅ **Parallax Suave** - Na imagem do hero
- ✅ **Header com Scroll Effect** - Blur/backdrop-filter
- ✅ **Acessibilidade** - ARIA labels, focus-visible, navegação por teclado
- ✅ **Performance** - Lazy loading, passive listeners, CSS otimizado
- ✅ **SEO Ready** - Meta tags, estrutura semântica, Open Graph ready

## 🎨 Personalização

### Cores (CSS Custom Properties)
Edite as variáveis em `:root` no `styles.css`:

```css
:root {
    --color-primary: #D43F3F;      /* Vermelho principal */
    --color-primary-dark: #B83232;  /* Vermelho escuro */
    --color-secondary: #1A1A2E;     /* Azul escuro */
    --color-accent: #F4C430;        /* Dourado/Amarelo */
    --whatsapp-green: #25D366;      /* Verde WhatsApp */
}
```

### WhatsApp
Atualize o número em todos os links:
- `https://wa.me/5511999999999` → Substitua `5511999999999` pelo número real (DDI + DDD + número)

### Textos
Edite diretamente no `index.html` - todos os textos estão em português.

## 📱 Breakpoints

| Dispositivo | Largura | Comportamento |
|-------------|---------|---------------|
| Desktop | > 1024px | Layout completo, grid 3 colunas |
| Tablet | 768px - 1024px | Grid 2 colunas, menu hamburger |
| Mobile | 480px - 768px | Grid 1 coluna, stack vertical |
| Small Mobile | < 480px | Padding reduzido, fontes menores |

## ♿ Acessibilidade

- Semântica HTML5 correta
- ARIA labels em elementos interativos
- Contraste WCAG AA
- Foco visível (`:focus-visible`)
- Navegação por teclado completa
- `prefers-reduced-motion` respeitado
- Alt texts descritivos nas imagens

## 🔧 Tecnologias

- **HTML5** semântico
- **CSS3** com Custom Properties (CSS Variables)
- **JavaScript Vanilla** (ES6+) - Sem dependências
- **IntersectionObserver API** para animações
- **CSS Grid & Flexbox** para layouts
- **Clamp()** para tipografia fluida

## 📄 Licença

Projeto criado para fins educacionais/demonstração.

---

**Dúvidas?** Abra o `index.html` no navegador e inspecione o código. Todos os comentários no HTML indicam onde cada foto deve ir.