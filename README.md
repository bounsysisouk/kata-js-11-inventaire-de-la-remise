# Kata JS 7 — L'inventaire de La Remise

Petit exercice de manipulation de tableaux en JavaScript, sur un
faux inventaire d'objets d'une ressourcerie (« La Remise »).
L'objectif : écrire six fonctions (quatre principales + deux bonus)
en utilisant **la bonne méthode de tableau**, pas une boucle
artisanale.

## Installation

```bash
npm install
```

Lancer les tests

```bash
npm test
```

Les tests sont dans kata.test.js. Ils constituent la consigne :
lis-les avant de coder, ils décrivent chaque cas attendu.

Structure

```
.
├── donnees.js       # jeu de données (10 objets) — ne pas modifier
├── kata.js          # à compléter : Mes fonctions
├── kata.test.js     # les tests — ne pas modifier
├── notes.md         # Mon rendu écrit (voir plus bas)
└── README.md
```

Les fonctions à implémenter

Dans kata.js, dans l'ordre :

## Fonction Méthode à utiliser Piège
- 1 listerLibelles(objets) map 
- 2 filtrerParStatut(objets, statut) filter retourne [] si rien
- 3 trouverParId(objets, id) find find renvoie undefined, pas null
- 4 poidsTotal(objets) reduce + Math.round arrondi à 1 décimale
- A compterParStatut(objets) reduce accumulateur = objet, pas nombre
- B trierParPrix(objets) sort sort mute → copier d'abord

Chaque fonction tient en une à deux lignes. Si tu écris une
boucle for de quinze lignes, c'est probablement qu'une méthode
existante fait déjà le travail — va voir sa page MDN.

### Liens MDN utiles

· Array.prototype.map()
· Array.prototype.filter()
· Array.prototype.find()
· Array.prototype.reduce()
· Array.prototype.sort()

### Contraintes

· ❌ Ne pas modifier donnees.js ni kata.test.js
· ❌ Aucune fonction ne doit faire de console.log — elles renvoient
  une valeur (comme le fera une route Express : elle ne bavarde pas,
  elle répond)
· ✅ Tous les tests doivent passer au vert

Licence

Projet pédagogique — usage libre.
