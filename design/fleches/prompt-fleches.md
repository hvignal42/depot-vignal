Tu es designer d'interface pour Rosa, une assistante administrative sur WhatsApp destinée aux entreprises du BTP. Dessine la paire de boutons de navigation « précédent / suivant » de l'application, en SVG et en CSS, avec animation.

## Identité Rosa
- Couleur principale : bordeaux #8A1F42 (la couleur du logo R). Survol du plein : #741936.
- Accent : rose vif #E5487A, réservé au focus clavier et aux signaux.
- Rose très pâle #FBEDF1 pour les fonds doux.
- État désactivé : flèche #CDBFC4, fond #FAF7F8, bordure #F1EAED.
- Mode sombre : flèche #F2B8C8, fond du bouton #2A1C22, bordure #3A2830, désactivé #5E4A52.
- Cohérence obligatoire avec la cloche de notifications déjà validée : trait fin de 1.6, extrémités arrondies, aucun angle vif.

## Style voulu
Variante choisie : [A trait fin | B chevron | C fond rose | D plein bordeaux]

- Épuré, léger visuellement, moderne (esprit iOS 18 / Linear / Lucide), haut de gamme.
- Bouton carré de 40 px, coins arrondis de 12 px, bordure de 1 px #ECE4E7, fond blanc.
- Flèche : tige horizontale et pointe ouverte (pistes A, C, D), ou pointe seule (piste B).
- Pas de dégradé, pas d'ombre lourde, pas d'effet 3D.

## Animation
- Survol d'un bouton actif : la flèche glisse de 2 px dans sa direction (vers la gauche pour « précédent », vers la droite pour « suivant »), en 280 ms avec un léger rebond (cubic-bezier(.3, .7, .4, 1.5)). La bordure passe à #E9C6D2 et une ombre très douce apparaît (0 4px 12px rgba(138, 31, 66, .08)).
- Clic : le bouton s'enfonce (scale .94) en 150 ms.
- Bouton désactivé : aucune animation, curseur « not-allowed ».
- Tout est coupé si l'utilisateur a activé `prefers-reduced-motion`.

## Contraintes techniques
- Icônes en `viewBox="0 0 24 24"`, affichées en 20 px dans le bouton, `stroke="currentColor"`, `stroke-width="1.6"`, `stroke-linecap="round"`, `stroke-linejoin="round"`.
- Flèche gauche : tige `M19 12H5`, pointe `M11 6l-6 6 6 6`. Flèche droite : symétrique.
- Chemins propres : 2 éléments maximum par icône, coordonnées à 1 décimale.
- Accessibilité : `<button type="button">` avec `aria-label` (« Précédent » / « Suivant »), icône en `aria-hidden="true"`, vrai attribut `disabled`, focus visible (contour 2 px #E5487A, décalé de 2 px).
- Les styles de l'état désactivé doivent passer devant ceux des variantes (attention à la spécificité CSS).

## Livrables
1. `arrow-left.svg`, `arrow-right.svg` (et `chevron-left.svg`, `chevron-right.svg` si piste B).
2. Un composant React `ArrowButton` avec les props `direction` ("left" | "right"), `disabled`, `onClick`, `label`, et un composant `Pager` qui affiche la paire.
3. Le CSS complet : états normal, survol, clic, focus, désactivé, mode sombre, animation, `prefers-reduced-motion`.

Montre d'abord un aperçu de la paire (un bouton actif, un désactivé) en clair et en sombre, puis donne le code.
