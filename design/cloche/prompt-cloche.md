Tu es designer d'icônes pour Rosa, une assistante administrative sur WhatsApp destinée aux entreprises du BTP. Dessine l'icône de la cloche de notifications de l'application, en SVG.

## Identité Rosa
- Couleur principale : bordeaux #8A1F42 (la couleur du logo R).
- Couleur d'accent : rose vif #E5487A, à utiliser seulement pour signaler quelque chose (notification non lue).
- Rose poudré #F7C9D6 et rose très pâle #FBEDF1 pour les fonds et remplissages doux.
- Mode sombre : trait #F2B8C8, accent #FF6F9C, fond #1E1418.
- Le logo est un R épais aux angles arrondis, avec une petite boucle intérieure. L'icône doit avoir la même douceur : courbes pleines, pas d'angles vifs.

## Style voulu
Variante choisie : [A trait fin | B trait + pastille | C duotone rose | D plein bordeaux | E fond rose | F signature Rosa]

- Épuré, léger visuellement, moderne (esprit iOS 18 / Linear / Lucide), haut de gamme.
- Une seule cloche, de face, symétrique. Dôme arrondi, base légèrement évasée, battant en petit arc sous la base.
- Pas de dégradé, pas d'ombre, pas d'effet 3D, pas de reflet doré.
- Rien de superflu : pas d'ondes de vibration, pas de texte, pas de cadre décoratif.

## Contraintes techniques
- `viewBox="0 0 24 24"`, lisible à 16, 20, 24 et 48 px.
- Version trait : `fill="none"`, `stroke-width="1.6"` à `1.75`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- Couleur via `currentColor` pour le trait, afin que l'icône suive la couleur du texte. Les couleurs fixes (pastille, remplissage) sont précisées en attribut.
- Marge intérieure d'au moins 2 px : le dessin tient dans la zone 2 → 22.
- Chemins propres et optimisés : 3 éléments maximum, coordonnées à 1 décimale, pas de transform, pas de `<g>` inutile.

## Livrables
1. `bell.svg` : l'icône au repos.
2. `bell-unread.svg` : la même avec une pastille rose #E5487A en haut à droite, détourée par un anneau de la couleur du fond (1.5 px), pour signaler une notification non lue.
3. `bell-dark.svg` : la version pour le mode sombre.
4. Un composant React `BellIcon` avec les props `size` (défaut 24), `unread` (booléen) et `className`, avec `aria-hidden="true"` et un exemple de bouton accessible (`aria-label="Notifications"`).
5. Une courte animation optionnelle au survol : la cloche oscille de ±8° autour de son sommet en 400 ms, désactivée si `prefers-reduced-motion`.

Montre d'abord un rendu des 3 SVG côte à côte, à 24 px et à 96 px, sur fond clair et sur fond sombre, puis donne le code.
