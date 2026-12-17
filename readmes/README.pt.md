# ![Sliderm - Biblioteca JavaScript de sliders e carrosséis](https://i.imgur.com/C5fGYJ5.png)

![Test](https://github.com/terrylinooo/sliderm.js/actions/workflows/testing.yml/badge.svg) [![codecov](https://codecov.io/gh/terrylinooo/sliderm.js/branch/master/graph/badge.svg?token=poJlzJqTlq)](https://codecov.io/gh/terrylinooo/sliderm.js) [![DeepScan grade](https://deepscan.io/api/teams/19398/projects/22800/branches/678024/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=19398&pid=22800&bid=678024)

[English](../README.md) | [繁體中文](README.zh-tw.md) | [简体中文](README.zh-cn.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | Português | [Italiano](README.it.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md) | [العربية](README.ar.md) | [Tiếng Việt](README.vi.md) | [Bahasa Indonesia](README.id.md)

Sliderm é uma biblioteca JavaScript para criar sliders e carrosséis. O `sliderm.js` tem cerca de 25 KB (8 KB com gzip): é leve, mas cheio de recursos.

- Sem dependências.
- Aprovado na verificação de qualidade do código, com testes que cobrem 100% das linhas, instruções e funções.
- Flexível e fácil de estender com suas próprias extensões.

## Demo

Experimente os efeitos e todas as opções no [playground](https://terrylinooo.github.io/sliderm.js/), que escreve o código para você. Também há uma demo no [JSFiddle](https://jsfiddle.net/terrylinooo/neqvwbru/).

## Recursos

![Demo do slider](https://i.imgur.com/TZdRQVb.gifg)

- Projetado para dispositivos móveis:
    - Vários breakpoints.
    - Deslize com o dedo em telas sensíveis ao toque.
    - Prévia da borda dos itens anterior e seguinte.
- Reprodução automática.
- Loop infinito.
- Pode ser usado com teclado e leitor de tela.
- Deslizamento em grupos ou de um item por vez.
- E muito mais: consulte as [opções](#opções) para ver os detalhes.

## Primeiros passos

Instalação

```
npm install sliderm
```

Importação

```javascript
import Sliderm from 'sliderm';
import 'sliderm/dist/css/sliderm.css';
```

Se o seu projeto compila Sass, você pode importar `sliderm/src/assets/scss/index.scss` em vez do arquivo CSS.

Ou inclua os arquivos do diretório `dist` no seu documento HTML. Nesse caso, `Sliderm` fica disponível como variável global.

```html
<link rel="stylesheet" href="./dist/css/sliderm.css" />
<script src="./dist/js/sliderm.js"></script>
```

## Exemplos

Esta estrutura HTML é obrigatória.

#### HTML

```html
<div class="sliderm your-class-name">
  <div class="sliderm__slider">
    <div class="sliderm__slides">
        <div class="sliderm__slide"><img src="./demo/1.jpg" /></div>
        <div class="sliderm__slide"><img src="./demo/2.jpg" /></div>
        <div class="sliderm__slide"><img src="./demo/3.jpg" /></div>
        <div class="sliderm__slide"><img src="./demo/4.jpg" /></div>
        <div class="sliderm__slide"><img src="./demo/5.jpg" /></div>
    </div>
  </div>
</div>
```

#### JavaScript

```javascript
const sliderm = new Sliderm('.your-class-name', {
  arrow: true,
  pagination: true,
  grouping: false,
  loop: true,
  preview: false,
  columns: 4,
  duration: 1000,
  spacing: 10,
  align: 'center',
});

sliderm.on('slide.start', () => {
  console.log('Just starting to slide!');
});

sliderm.on('slide.end', () => {
  console.log('The slider is stopped.');
});
```

## Opções

| Opção | Padrão | Descrição |
|---|---|---|
| `arrow` | `true` | Exibe os botões de seta. |
| `pagination` | `true` | Exibe os pontos de paginação. |
| `spinner` | `true` | Exibe um indicador de carregamento enquanto o slider é inicializado. |
| `grouping` | `false` | Quanto deslizar: `false` é um item por vez e `true` é a linha inteira. Com três colunas, 1 2 3 passa a ser 2 3 4 ou 4 5 6. |
| `loop` | `true` | Recomeça depois do último item. |
| `preview` | `false` | Mostra as bordas dos itens anterior e seguinte. |
| `breakpoint` | `true` | Reduz o número de colunas em telas estreitas. |
| `touch` | `true` | Permite deslizar com o dedo em dispositivos com tela sensível ao toque. |
| `autoplay` | `false` | Desliza automaticamente. |
| `columns` | `4` | O número de itens visíveis. |
| `duration` | `1000` | A duração da transição, em milissegundos. |
| `spacing` | `10` | O espaço entre os itens, em pixels. |
| `align` | `'center'` | O alinhamento vertical dos itens: `'top'`, `'center'` ou `'bottom'`. |
| `effect` | `'slide'` | Como trocar os slides. `'slide'` os desloca; para os demais valores, consulte [Efeitos](#efeitos). |
| `lightbox` | `false` | Mostra as fotos em tamanho original; consulte [Lightbox](#lightbox). |
| `extensions` | `[]` | Seus próprios módulos e componentes. Cada um é uma função nomeada. |

Em vez de um seletor CSS, você também pode passar um elemento do DOM: `new Sliderm(element, options)`.

Os detalhes de um recurso são definidos por uma opção de mesmo nome com o prefixo `_`. Os campos que você omitir mantêm os valores padrão.

| Opção | Padrão |
|---|---|
| `_arrow` | `{ color: '#ffffff', bgColor: '#000000', opacity: 0.5, size: 16, shape: 'circle', bold: 2 }` |
| `_pagination` | `{ color: '#aaaaaa', activeColor: '#00a0a0' }` |
| `_preview` | `{ edge: 40 }` |
| `_spinner` | `{ color: '#1cbbb4' }` |
| `_breakpoint` | `{ columns: { 4: false, 3: 960, 2: 768, 1: 420 } }` |
| `_touch` | `{ threshold: 10, duration: 300 }` |
| `_autoplay` | `{ direction: 'right', duration: 5000 }` |
| `_effect` | `{ target: 'slide', stagger: 0.4 }` |
| `_lightbox` | `{ trigger: 'image', caption: true }` |
| `_labels` | `{ carousel: 'Carousel', slide: 'Slide {index} of {total}', previous: 'Previous slide', next: 'Next slide', pagination: 'Pagination', page: 'Go to page {index}' }` |

- `_arrow`: `size` fica entre 13 e 28, `shape` é `'circle'`, `'square'` ou `'none'`, e `bold` é 1, 2 ou 3.
- `_pagination`: as cores da borda dos pontos e do ponto da página atual. Qualquer cor CSS funciona.
- `_breakpoint`: as chaves são os números de colunas, e os valores são as larguras de tela em pixels abaixo das quais eles se aplicam. Eles apenas reduzem o número de `columns`. Se você definir o campo `columns`, ele substituirá todos os breakpoints padrão.
- `_touch`: `threshold` é a distância mínima de um deslize em pixels, e `duration` é sua duração máxima em milissegundos. Um movimento mais curto é um toque e, portanto, abre um link. Os próprios navegadores tratam movimentos de 10 a 15 pixels como um toque, então um limite muito menor dificulta tocar nos links.
- `_labels`: os textos para leitores de tela. Traduza-os se o seu site não estiver em inglês.

## Efeitos

Troque os slides com um dos 118 efeitos em vez de deslocá-los, que é o comportamento padrão (`effect: 'slide'`). Os efeitos ficam em um arquivo separado, então quem não os usa não precisa carregá-los.

```js
import Sliderm from 'sliderm';
import SlidermEffects from 'sliderm/dist/js/sliderm-effects.js';

new Sliderm('#example', {
  columns: 1,
  effect: 'cube',
  extensions: [SlidermEffects],
});
```

| Grupo | Efeitos |
|---|---|
| Objetos 3D | `cube`, `cube-up`, `cube-inside`, `flip`, `flip-up`, `flip-diagonal`, `book`, `calendar`, `fold`, `fold-up`, `blinds`, `blinds-vertical`, `mosaic`, `mosaic-random`, `mosaic-center` |
| Movimentos | `fade`, `fade-black`, `fade-white`, `blur`, `zoom`, `zoom-out`, `push`, `push-up`, `parallax`, `cover`, `cover-up`, `uncover`, `uncover-up`, `squeeze`, `spin`, `newspaper`, `swing`, `fall`, `rise`, `hinge`, `carousel`, `coverflow`, `shuffle`, `toss`, `drop`, `depart`, `wheel` |
| Fragmentos | `shatter`, `explode`, `assemble`, `vortex`, `crumble`, `bricks`, `shred`, `dominoes`, `tiles-shrink`, `tiles-spiral`, `tiles-snake`, `checker`, `diamonds`, `bubbles`, `comb`, `comb-wide`, `curtain`, `stairs`, `strips`, `louver`, `quarters`, `split`, `split-up`, `doors`, `doors-close`, `hatch` |
| Formas | `iris`, `iris-close`, `star`, `heart`, `diamond`, `hexagon`, `triangle`, `flower`, `gear`, `corner`, `eye`, `barn`, `wipe`, `wipe-diagonal`, `wipe-soft`, `zigzag`, `waves`, `clock`, `propeller`, `fan`, `dots`, `stripes` |
| Efeitos com shaders (WebGL) | `ripple`, `burn`, `liquid`, `pixelate`, `glitch`, `swirl`, `dust`, `kaleidoscope`, `honeycomb`, `halftone`, `ink`, `smoke`, `melt`, `wind`, `channel`, `beam`, `hyperspace`, `glass`, `neon`, `frost`, `globe`, `curl` |
| Fotos 3D (WebGL) | `depth`, `depth-orbit`, `depth-scan`, `depth-fog`, `depth-theater`, `depth-focus` |

- Os efeitos com WebGL precisam de uma imagem em cada slide. Os demais funcionam com qualquer conteúdo.
- Os efeitos não funcionam em conjunto com `preview`. Nesse caso, os slides se deslocam como de costume.
- Os efeitos de profundidade transformam uma foto em uma cena 3D que acompanha o mouse ou o movimento do celular. Adicione à imagem um mapa de profundidade, em que branco é perto e preto é longe: `<img src="photo.jpg" data-depth="photo-depth.jpg">`. Os iPhones não informam o movimento sem uma permissão, então neles a foto se move sozinha. Com várias colunas, as fotos só têm profundidade durante a troca.
- Imagens de outro site precisam do atributo `crossorigin` e da permissão desse site. Se um efeito não puder ser usado, ele será substituído por `fade`.
- Usuários que preferem movimento reduzido não veem nenhum efeito.

### Várias colunas

Cada slide é trocado separadamente, um após o outro. Com `grouping: true`, todos são substituídos por novos.

```js
new Sliderm('#example', {
  columns: 3,
  grouping: true,
  effect: 'flip',
  _effect: { target: 'slide', stagger: 0.4 },
  extensions: [SlidermEffects],
});
```

| Campo | Padrão | Descrição |
|---|---|---|
| `target` | `'slide'` | `'slide'` troca cada slide separadamente; `'row'` troca a linha inteira como uma única imagem. |
| `stagger` | `0.4` | Quanto tempo depois do primeiro slide o último começa, como fração de `duration`: de `0` (todos ao mesmo tempo) a `0.9`. |

## Lightbox

Mostre as fotos em tamanho original. É uma extensão com script e arquivo CSS próprios.

```js
import Sliderm from 'sliderm';
import SlidermLightbox from 'sliderm/dist/js/sliderm-lightbox.js';
import 'sliderm/dist/css/sliderm-lightbox.css';

new Sliderm('#example', {
  lightbox: true,
  _lightbox: { trigger: 'button' },
  extensions: [SlidermLightbox],
});
```

| Campo | Padrão | Descrição |
|---|---|---|
| `trigger` | `'image'` | O que abre o lightbox: `'image'` é um clique em qualquer lugar da foto; `'button'` é um botão no canto inferior direito dela. |
| `caption` | `true` | Exibe o texto de `data-caption` ou do `<figcaption>` do slide. |

- Ele usa a primeira imagem de cada slide. Defina um arquivo maior com `<img src="small.jpg" data-full="large.jpg">` ou coloque na imagem um link para ele.
- Se as fotos forem links para outras páginas, use `trigger: 'button'`. Com `'image'`, um clique abre o lightbox em vez do link.
- Pode ser usado com as teclas de seta, a tecla Escape e deslizes. Depois que ele é fechado, o slider mostra a mesma foto.
- Ele emite os eventos `lightbox.open` e `lightbox.close`. Traduza seus botões com `_labels: { enlarge: 'Enlarge image {index}', close: 'Close' }`.

## Métodos

| Método | Descrição |
|---|---|
| `slideTo(page)` | Desliza até uma página, começando em 1. `'>'` é a próxima e `'<'` é a anterior. Uma página que não existe é ignorada. |
| `getPosition()` | Retorna o número da página atual. |
| `on(event, handler)` | Adiciona um listener de evento. |
| `off(event, handler)` | Remove um listener de evento, ou todos eles se você omitir o handler. |
| `getOption(name)` | Retorna uma opção, por exemplo `'columns'` ou `'arrow.size'`. `columns` é o número adequado à tela atual. |
| `updateOption(name, value)` | Altera uma opção. Os slides são reorganizados se ela afetar o layout: `columns`, `grouping`, `loop`, `preview`, `preview.edge`, `breakpoint`, `breakpoint.columns`, `spacing` e `align`. |
| `destroy()` | Remove tudo o que o Sliderm adicionou e restaura o HTML original. Depois disso, os métodos não fazem nada. |

Após um redimensionamento, o slider continua exibindo o slide que era o primeiro antes, desde que o usuário não o mova.

## Estilos

Todos os slides têm a mesma largura, que depende apenas de `columns`. O Sliderm define `flex`, `min-width`, `max-width`, `box-sizing`, o `margin` horizontal e o `padding` dos slides, portanto estilize os elementos dentro deles e use a opção `spacing` para o espaço entre eles. Um conteúdo mais largo que o slide não o alarga: imagens, vídeos e iframes são reduzidos, e palavras longas são quebradas; qualquer outro conteúdo, como uma tabela larga, deve ser colocado em um elemento com `overflow-x: auto`. Deslizar o dedo sobre um elemento desses rola o conteúdo dele e não move o slider.

## Eventos

| Evento | Descrição |
|---|---|
| `slide.start` | O slider começa a deslizar. |
| `slide.end` | O slider parou. É emitido apenas uma vez se um movimento for interrompido pelo seguinte. |
| `breakpoint.changed` | O número de colunas mudou. |
| `destroy` | O slider está prestes a ser destruído. |

## Acessibilidade

- As setas e a paginação são botões com nome, e a página atual é marcada com `aria-current`.
- Somente os slides na área visível estão na ordem de tabulação e disponíveis para leitores de tela. As cópias que preenchem os espaços de um loop não estão.
- O nome do slider vem de `_labels.carousel`. Defina um `aria-label` no seu elemento `sliderm` para dar a ele um nome melhor.
- Se o usuário preferir movimento reduzido, os slides se movem sem transição e nunca sozinhos. A reprodução automática também espera enquanto algo em um slide estiver com o foco.
- Se algo em um slide oculto receber o foco, ou se for o destino de um link como `#photo-5`, o slider se move até lá. No seu próprio código, use `slideTo()` em vez de `scrollIntoView()`.
- Se o slide com o foco sair da área visível, o contêiner dos slides recebe o foco, para que a próxima tecla Tab continue nos slides visíveis.

As cópias são criadas com `cloneNode()`, que não copia listeners de eventos. Se os seus slides precisarem deles, adicione um único listener ao elemento `sliderm`. O que os usuários digitam em um campo de formulário de uma cópia não é enviado, portanto use `loop: false` e `preview: false` para slides com campos de formulário.

## Atualização a partir da 1.x

Na maioria dos projetos, basta substituir os arquivos. Estas são as mudanças:

- Deslizar para a esquerda leva ao próximo slide, e deslizar para a direita, ao anterior. Antes era o contrário.
- As setas e os pontos de paginação são elementos `<button>` em vez de `<div>`. Os nomes das classes são os mesmos, mas verifique seu CSS se ele depender dos nomes das tags. Use o `sliderm.css` da mesma versão.
- `destory()` agora se chama `destroy()`, e o evento `destory` se chama `destroy`. Os nomes antigos ainda funcionam, mas estão obsoletos.
- Cada slider tem suas próprias opções e extensões. Passe-as para todos os sliders que precisarem delas.
- Os breakpoints padrão não aumentam mais o número de `columns`. Por exemplo, `columns: 2` virava 3 colunas em uma tela de 900 pixels.
- `slide.end` é emitido quando o slider para, não quando ele começa a se mover.
- `getPosition()` retorna a nova página imediatamente quando um loop recomeça, então o número nunca fica fora do intervalo.
- `slideTo()` ignora uma página que não existe.
- Um slider com menos slides do que `columns`, ou com apenas um grupo, não se move.
- As cópias dos slides não têm os atributos `id` e `name`.
- A posição é definida como porcentagem no estilo `transform`, em vez de pixels.
- Conteúdo largo não alarga mais um slide. Consulte [Estilos](#estilos).
- Se uma extensão substituir o módulo integrado `transform`, ela receberá um comprimento CSS como `'calc(-100% + 80px)'` em vez de um número. `sliderm.go('transform', -100)` ainda significa pixels.
- Se uma extensão substituir o módulo integrado `slide`, o terceiro argumento dele poderá ser `'stop'` ou `'layout'`: ir até a posição sem transição. Um módulo escrito para a 1.x não sabe mais onde os slides estão: com `preview`, há uma cópia a mais de cada lado, e não há cópias se houver menos slides do que `columns`. Deixe que `sliderm.getPage()` faça o cálculo: `sliderm.go('transform', page.axis(page.cell(position)))`.
- Os módulos que organizam os slides, como `clone`, são chamados novamente quando o número de colunas muda. Antes disso, os elementos com o nome de classe `sliderm__slide--clone` ou `sliderm__slide--empty` são removidos.
- O Sliderm é escrito em TypeScript, e o pacote inclui os tipos. Os arquivos em `src` agora são arquivos `.ts`, portanto importe `sliderm` em vez de `sliderm/src/...`.
- O `sliderm.js` é compilado para navegadores com suporte a módulos ES. O Internet Explorer não é compatível.

## Sobre

O Sliderm é desenvolvido por [Terry Lin](https://terryl.in). É distribuído sob a **licença MIT**.

O blog de Terry Lin aborda [pesquisa em IA e 3D](https://terryl.in/pt/blog): testes práticos de ferramentas de IA, desenvolvimento orientado por IA e trabalhos em 3D com Blender e Three.js.

Terry Lin também desenvolve o PCDIY. Suas [ferramentas de imagem online](https://pcdiy.com) ajudam você a preparar as imagens dos seus slides: comprimir e redimensionar imagens, converter HEIC para JPG e remover fundos. Os arquivos são processados no seu próprio dispositivo, sem upload e sem cadastro.
