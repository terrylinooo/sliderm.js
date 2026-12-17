# ![Sliderm - Bibliothèque JavaScript de slider et de carrousel](https://i.imgur.com/C5fGYJ5.png)

![Test](https://github.com/terrylinooo/sliderm.js/actions/workflows/testing.yml/badge.svg) [![codecov](https://codecov.io/gh/terrylinooo/sliderm.js/branch/master/graph/badge.svg?token=poJlzJqTlq)](https://codecov.io/gh/terrylinooo/sliderm.js) [![DeepScan grade](https://deepscan.io/api/teams/19398/projects/22800/branches/678024/badge/grade.svg)](https://deepscan.io/dashboard#view=project&tid=19398&pid=22800&bid=678024)

[English](../README.md) | [繁體中文](README.zh-tw.md) | [简体中文](README.zh-cn.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | Français | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [Italiano](README.it.md) | [Русский](README.ru.md) | [Türkçe](README.tr.md) | [العربية](README.ar.md) | [Tiếng Việt](README.vi.md) | [Bahasa Indonesia](README.id.md)

Sliderm est une bibliothèque JavaScript de slider et de carrousel. `sliderm.js` pèse environ 25 Ko (8 Ko avec gzip) : léger, mais riche en fonctionnalités.

- Aucune dépendance.
- Contrôle de qualité du code réussi, avec des tests qui couvrent 100 % des lignes, des instructions et des fonctions.
- Flexible et facile à étendre : vous pouvez écrire vos propres extensions.

## Démo

Essayez les effets et toutes les options dans le [playground](https://terrylinooo.github.io/sliderm.js/), qui écrit le code pour vous. Une démo est aussi disponible sur [JSFiddle](https://jsfiddle.net/terrylinooo/neqvwbru/).

## Fonctionnalités

![Démo du slider](https://i.imgur.com/TZdRQVb.gifg)

- Conçu pour les appareils mobiles :
    - Plusieurs points de rupture.
    - Balayage tactile.
    - Aperçu du bord des slides précédente et suivante.
- Lecture automatique.
- Boucle infinie.
- Utilisable au clavier et avec un lecteur d'écran.
- Défilement par groupe entier ou élément par élément.
- et plus encore... consultez les [options](#options) pour en savoir plus.

## Prise en main

Installation

```
npm install sliderm
```

Importation

```javascript
import Sliderm from 'sliderm';
import 'sliderm/dist/css/sliderm.css';
```

Si votre projet compile du Sass, vous pouvez importer `sliderm/src/assets/scss/index.scss` à la place du fichier CSS.

Vous pouvez aussi inclure les fichiers du répertoire `dist` dans votre document HTML. `Sliderm` est alors disponible en tant que variable globale.

```html
<link rel="stylesheet" href="./dist/css/sliderm.css" />
<script src="./dist/js/sliderm.js"></script>
```

## Exemples

Cette structure HTML est obligatoire.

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

## Options

| Option | Valeur par défaut | Description |
|---|---|---|
| `arrow` | `true` | Affiche les boutons fléchés. |
| `pagination` | `true` | Affiche les points de pagination. |
| `spinner` | `true` | Affiche un indicateur de chargement pendant l'initialisation du slider. |
| `grouping` | `false` | Amplitude du défilement : `false` avance d'un élément à la fois, `true` de toute la rangée. Avec trois colonnes, 1 2 3 devient 2 3 4 ou 4 5 6. |
| `loop` | `true` | Recommence au début après le dernier élément. |
| `preview` | `false` | Laisse apparaître les bords des éléments précédent et suivant. |
| `breakpoint` | `true` | Réduit le nombre de colonnes sur les écrans étroits. |
| `touch` | `true` | Active le balayage sur les appareils tactiles. |
| `autoplay` | `false` | Fait défiler les slides automatiquement. |
| `columns` | `4` | Nombre d'éléments visibles. |
| `duration` | `1000` | Durée de la transition, en millisecondes. |
| `spacing` | `10` | Espace entre les éléments, en pixels. |
| `align` | `'center'` | Alignement vertical des éléments : `'top'`, `'center'` ou `'bottom'`. |
| `effect` | `'slide'` | Manière de changer de slide. `'slide'` les déplace ; pour les autres valeurs, voir [Effets](#effets). |
| `lightbox` | `false` | Affiche les photos en taille réelle, voir [Lightbox](#lightbox). |
| `extensions` | `[]` | Vos propres modules et composants. Chacun est une fonction nommée. |

Au lieu d'un sélecteur CSS, vous pouvez aussi passer un élément DOM : `new Sliderm(element, options)`.

Les détails d'une fonctionnalité se règlent avec une option du même nom, préfixée par `_`. Les champs que vous omettez conservent leur valeur par défaut.

| Option | Valeur par défaut |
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

- `_arrow` : `size` est compris entre 13 et 28, `shape` vaut `'circle'`, `'square'` ou `'none'`, et `bold` vaut 1, 2 ou 3.
- `_pagination` : les couleurs de bordure des points et du point de la page actuelle. Toute couleur CSS convient.
- `_breakpoint` : les clés sont les nombres de colonnes, et les valeurs sont les largeurs d'écran en pixels au-dessous desquelles ils s'appliquent. Les points de rupture ne peuvent que réduire le nombre défini par `columns`. Si vous définissez le champ `columns`, il remplace tous les points de rupture par défaut.
- `_touch` : `threshold` est la distance minimale d'un balayage en pixels, et `duration` sa durée maximale en millisecondes. Un mouvement plus court est un appui et ouvre donc un lien. Les navigateurs considèrent eux-mêmes 10 à 15 pixels comme un appui : avec un seuil nettement plus bas, il devient plus difficile d'appuyer sur les liens.
- `_labels` : les textes destinés aux lecteurs d'écran. Traduisez-les si votre site n'est pas en anglais.

## Effets

Changez de slide avec l'un des 118 effets au lieu du déplacement par défaut (`effect: 'slide'`). Les effets se trouvent dans un fichier séparé : ceux qui ne les utilisent pas n'ont pas à les charger.

```js
import Sliderm from 'sliderm';
import SlidermEffects from 'sliderm/dist/js/sliderm-effects.js';

new Sliderm('#example', {
  columns: 1,
  effect: 'cube',
  extensions: [SlidermEffects],
});
```

| Groupe | Effets |
|---|---|
| Objets 3D | `cube`, `cube-up`, `cube-inside`, `flip`, `flip-up`, `flip-diagonal`, `book`, `calendar`, `fold`, `fold-up`, `blinds`, `blinds-vertical`, `mosaic`, `mosaic-random`, `mosaic-center` |
| Mouvements | `fade`, `fade-black`, `fade-white`, `blur`, `zoom`, `zoom-out`, `push`, `push-up`, `parallax`, `cover`, `cover-up`, `uncover`, `uncover-up`, `squeeze`, `spin`, `newspaper`, `swing`, `fall`, `rise`, `hinge`, `carousel`, `coverflow`, `shuffle`, `toss`, `drop`, `depart`, `wheel` |
| Fragments | `shatter`, `explode`, `assemble`, `vortex`, `crumble`, `bricks`, `shred`, `dominoes`, `tiles-shrink`, `tiles-spiral`, `tiles-snake`, `checker`, `diamonds`, `bubbles`, `comb`, `comb-wide`, `curtain`, `stairs`, `strips`, `louver`, `quarters`, `split`, `split-up`, `doors`, `doors-close`, `hatch` |
| Formes | `iris`, `iris-close`, `star`, `heart`, `diamond`, `hexagon`, `triangle`, `flower`, `gear`, `corner`, `eye`, `barn`, `wipe`, `wipe-diagonal`, `wipe-soft`, `zigzag`, `waves`, `clock`, `propeller`, `fan`, `dots`, `stripes` |
| Effets de shader (WebGL) | `ripple`, `burn`, `liquid`, `pixelate`, `glitch`, `swirl`, `dust`, `kaleidoscope`, `honeycomb`, `halftone`, `ink`, `smoke`, `melt`, `wind`, `channel`, `beam`, `hyperspace`, `glass`, `neon`, `frost`, `globe`, `curl` |
| Photos 3D (WebGL) | `depth`, `depth-orbit`, `depth-scan`, `depth-fog`, `depth-theater`, `depth-focus` |

- Les effets WebGL nécessitent une image dans chaque slide. Les autres fonctionnent avec n'importe quel contenu.
- Les effets ne sont pas compatibles avec `preview`. Dans ce cas, les slides se déplacent comme d'habitude.
- Les effets de profondeur transforment une photo en une scène 3D qui suit la souris ou les mouvements d'un téléphone. Ajoutez une carte de profondeur à l'image, où le blanc est proche et le noir éloigné : `<img src="photo.jpg" data-depth="photo-depth.jpg">`. Les iPhone ne communiquent pas leurs mouvements sans autorisation : la photo y bouge donc d'elle-même. Avec plusieurs colonnes, les photos n'ont de la profondeur que pendant le changement.
- Les images provenant d'un autre site nécessitent l'attribut `crossorigin` et l'autorisation de ce site. Si un effet ne peut pas être utilisé, il est remplacé par `fade`.
- Les utilisateurs qui préfèrent réduire les animations ne voient aucun effet.

### Plusieurs colonnes

Chaque slide change séparément, l'une après l'autre. Avec `grouping: true`, elles sont toutes remplacées par de nouvelles.

```js
new Sliderm('#example', {
  columns: 3,
  grouping: true,
  effect: 'flip',
  _effect: { target: 'slide', stagger: 0.4 },
  extensions: [SlidermEffects],
});
```

| Champ | Valeur par défaut | Description |
|---|---|---|
| `target` | `'slide'` | `'slide'` change chaque slide séparément, `'row'` change toute la rangée comme une seule image. |
| `stagger` | `0.4` | Retard de la dernière slide par rapport à la première, en fraction de `duration` : de `0` (toutes en même temps) à `0.9`. |

## Lightbox

Affichez les photos en taille réelle. Il s'agit d'une extension qui a son propre script et son propre fichier CSS.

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

| Champ | Valeur par défaut | Description |
|---|---|---|
| `trigger` | `'image'` | Ce qui ouvre la lightbox : `'image'` correspond à un clic n'importe où sur la photo, `'button'` à un bouton dans son coin inférieur droit. |
| `caption` | `true` | Affiche le texte de `data-caption`, ou celui de l'élément `<figcaption>` de la slide. |

- Elle utilise la première image de chaque slide. Indiquez un fichier plus grand avec `<img src="small.jpg" data-full="large.jpg">`, ou placez sur l'image un lien vers ce fichier.
- Si les photos sont des liens vers d'autres pages, utilisez `trigger: 'button'`. Avec `'image'`, un clic ouvre la lightbox au lieu du lien.
- Elle s'utilise avec les touches fléchées, la touche Échap et le balayage. Après sa fermeture, le slider affiche la même photo.
- Elle émet les événements `lightbox.open` et `lightbox.close`. Traduisez ses boutons avec `_labels: { enlarge: 'Enlarge image {index}', close: 'Close' }`.

## Méthodes

| Méthode | Description |
|---|---|
| `slideTo(page)` | Fait défiler jusqu'à une page, à partir de 1. `'>'` désigne la suivante et `'<'` la précédente. Une page qui n'existe pas est ignorée. |
| `getPosition()` | Renvoie le numéro de la page actuelle. |
| `on(event, handler)` | Ajoute un écouteur d'événement. |
| `off(event, handler)` | Supprime un écouteur d'événement, ou tous si vous omettez le gestionnaire. |
| `getOption(name)` | Renvoie une option, par exemple `'columns'` ou `'arrow.size'`. `columns` est le nombre adapté à l'écran actuel. |
| `updateOption(name, value)` | Modifie une option. Les slides sont réorganisées si l'option concerne leur disposition : `columns`, `grouping`, `loop`, `preview`, `preview.edge`, `breakpoint`, `breakpoint.columns`, `spacing` et `align`. |
| `destroy()` | Supprime tout ce que Sliderm a ajouté et rétablit le HTML d'origine. Les méthodes n'ont ensuite plus aucun effet. |

Après un redimensionnement, le slider affiche toujours la slide qui était la première auparavant, tant que l'utilisateur ne le déplace pas.

## Styles

Toutes les slides ont la même largeur, qui dépend uniquement de `columns`. Sliderm définit `flex`, `min-width`, `max-width`, `box-sizing`, le `margin` horizontal et le `padding` des slides : appliquez donc plutôt vos styles aux éléments qu'elles contiennent, et utilisez l'option `spacing` pour l'espace qui les sépare. Un contenu plus large qu'une slide ne l'étire pas : les images, les vidéos et les iframes sont réduites, les mots longs sont coupés, et tout autre contenu, comme un tableau large, est à placer dans un élément avec `overflow-x: auto`. Toucher un tel élément le fait défiler, sans déplacer le slider.

## Événements

| Événement | Description |
|---|---|
| `slide.start` | Le slider commence à défiler. |
| `slide.end` | Le slider s'est arrêté. L'événement n'est émis qu'une fois si un mouvement est interrompu par le suivant. |
| `breakpoint.changed` | Le nombre de colonnes a changé. |
| `destroy` | Le slider est sur le point d'être détruit. |

## Accessibilité

- Les flèches et la pagination sont des boutons dotés d'un nom, et la page actuelle est signalée par `aria-current`.
- Seules les slides de la zone visible font partie de l'ordre de tabulation et sont accessibles aux lecteurs d'écran. Les copies qui comblent les vides d'une boucle ne le sont pas.
- Le nom du slider est défini par `_labels.carousel`. Ajoutez un `aria-label` à votre élément `sliderm` pour lui donner un nom plus parlant.
- Si l'utilisateur préfère réduire les animations, les slides changent sans transition et ne défilent pas d'elles-mêmes. La lecture automatique attend aussi tant qu'un élément d'une slide a le focus.
- Si un élément d'une slide masquée reçoit le focus, ou s'il est la cible d'un lien tel que `#photo-5`, le slider s'y déplace. Dans votre propre code, utilisez `slideTo()` plutôt que `scrollIntoView()`.
- Si la slide qui a le focus sort de la zone visible, le conteneur des slides reçoit le focus, afin que le prochain appui sur la touche Tab se poursuive dans les slides visibles.

Les copies sont créées avec `cloneNode()`, qui ne copie pas les écouteurs d'événements. Si vos slides en ont besoin, ajoutez un seul écouteur à l'élément `sliderm`. Ce que les utilisateurs saisissent dans un champ de formulaire d'une copie n'est pas envoyé : utilisez donc `loop: false` et `preview: false` pour les slides qui contiennent des champs de formulaire.

## Migration depuis la version 1.x

Pour la plupart des projets, il suffit de remplacer les fichiers. Voici ce qui a changé :

- Un balayage vers la gauche mène à la slide suivante, et un balayage vers la droite à la précédente. C'était l'inverse auparavant.
- Les flèches et les points de pagination sont des éléments `<button>` au lieu de `<div>`. Leurs noms de classe sont identiques, mais vérifiez votre CSS s'il dépend des noms de balises. Utilisez le fichier `sliderm.css` de la même version.
- `destory()` s'appelle désormais `destroy()`, et l'événement `destory` s'appelle `destroy`. Les anciens noms fonctionnent encore, mais ils sont obsolètes.
- Chaque slider a ses propres options et extensions. Passez-les à chaque slider qui en a besoin.
- Les points de rupture par défaut n'augmentent plus le nombre défini par `columns`. Par exemple, `columns: 2` donnait 3 colonnes sur un écran de 900 pixels.
- `slide.end` est émis quand le slider s'est arrêté, et non quand il démarre.
- `getPosition()` renvoie immédiatement la nouvelle page quand une boucle recommence : le numéro n'est donc jamais hors limites.
- `slideTo()` ignore une page qui n'existe pas.
- Un slider qui a moins de slides que `columns`, ou un seul groupe, ne bouge pas.
- Les copies des slides n'ont pas d'attributs `id` et `name`.
- La position est définie en pourcentage dans le style `transform`, et non plus en pixels.
- Un contenu large n'étire plus la slide. Voir [Styles](#styles).
- Si une extension remplace le module intégré `transform`, elle reçoit une longueur CSS telle que `'calc(-100% + 80px)'` au lieu d'un nombre. `sliderm.go('transform', -100)` s'exprime toujours en pixels.
- Si une extension remplace le module intégré `slide`, son troisième argument peut être `'stop'` ou `'layout'` : il faut alors s'y rendre sans transition. Un module écrit pour la version 1.x ne sait plus où se trouvent les slides : avec `preview`, il y a une copie de plus de chaque côté, et il n'y a aucune copie s'il y a moins de slides que `columns`. Laissez `sliderm.getPage()` faire le calcul : `sliderm.go('transform', page.axis(page.cell(position)))`.
- Les modules qui gèrent la disposition des slides, comme `clone`, sont rappelés quand le nombre de colonnes change. Les éléments portant le nom de classe `sliderm__slide--clone` ou `sliderm__slide--empty` sont supprimés auparavant.
- Sliderm est écrit en TypeScript, et le paquet inclut les types. Les fichiers de `src` sont désormais des fichiers `.ts` : importez donc `sliderm` au lieu de `sliderm/src/...`.
- `sliderm.js` est conçu pour les navigateurs qui prennent en charge les modules ES. Internet Explorer n'est pas pris en charge.

## À propos

Sliderm est développé par [Terry Lin](https://terryl.in). Il est publié sous **licence MIT**.

Le blog de Terry Lin est consacré à la [recherche sur la 3D et l'IA](https://terryl.in/fr/blog) : tests pratiques d'outils d'IA, développement piloté par l'IA et travaux 3D avec Blender et Three.js.

Terry Lin développe aussi PCDIY. Ses [outils d'image en ligne](https://pcdiy.com) vous aident à préparer les images de vos slides : compresser et redimensionner des images, convertir du HEIC en JPG et supprimer l'arrière-plan. Les fichiers sont traités sur votre propre appareil, sans envoi ni inscription.
