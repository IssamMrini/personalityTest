# Quel personnage es-tu ?

Test de personnalité mesurant six axes de tempérament, puis mise en correspondance
avec un roster de personnages parmi treize univers.

## Les six axes

| Axe | Négatif | Positif |
|-----|---------|---------|
| Morale | Impitoyable | Héroïque |
| Ego | Effacé | Ego démesuré |
| Force | Ruse & intellect | Puissance brute |
| Rapport aux autres | Solitaire | Esprit d'équipe |
| Ton | Sérieux | Léger |
| Ordre | Chaos | Discipline |

## Les deux parcours

- **Réglage direct** — on place soi-même les six curseurs, puis 9 questions affinent
  le résultat. Le personnage n'est révélé qu'à la fin.
- **Test complet** — 20 mises en situation : 16 communes à tous les univers,
  4 propres à l'univers choisi.

## Comment ça marche

Chaque personnage est décrit par un vecteur sur les six axes. Les réponses produisent
un profil normalisé en z-score sur le jeu de questions actif, recalé sur l'amplitude
réelle du vivier sélectionné, puis comparé à chaque personnage par distance
euclidienne pondérée.

Les questions d'affinage n'ajoutent pas un cran : chaque réponse porte une position
implicite et le curseur se déplace d'une fraction du chemin vers elle. Confirmer son
propre réglage ne le pousse donc pas vers l'extrême.

## Univers

Marvel, DC, One Piece, Naruto, Bleach, Jujutsu Kaisen, jeux vidéo solo, types Pokémon,
Yu-Gi-Oh (Duel Monsters et GX), JoJo, League of Legends, Eyeshield 21, films.

## Lancer en local

```bash
npm install
npm run dev
```

## Déploiement

Un push sur `main` déclenche le workflow GitHub Actions qui construit le site et le
publie sur GitHub Pages. Dans les réglages du dépôt, section **Pages**, choisir
**GitHub Actions** comme source.
