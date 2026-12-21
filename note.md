# Notes — Kata JS 11

## Pourquoi `filtrerParStatut` renvoie `[]` et `trouverParId` renvoie `null`

 C’est une distinction sémantique entre**une collection** et **un élément**.

`filtrerParStatut` renvoie **toujours un tableau**. « Aucun objet ne
correspond » se représente naturellement par un tableau vide, c’est
la même chose que « j'ai cherché, la liste des résultats est vide ».
Côté HTTP, ça se traduit par un `200 OK` avec `[]` : la requête est
valide, la ressource « liste des objets au statut X » existe, elle est
simplement vide. Répondre `404` serait mentir sur la nature de la
ressource.

`trouverParId` renvoie **un élément ou rien**. La consigne est
d'identifier UN objet précis. S'il n'existe pas, la ressource demandée
n'existe pas : `null` en JS, `404 Not Found` en HTTP. Renvoyer `[]`
ici serait bizarre (on n'a jamais demandé une liste) et forcerait
l'appelant à tester `resultat.length === 0` au lieu de `resultat === null`,
ce qui mélange deux patterns.

Règle mentale : *collection → tableau (vide si rien), élément → null
(si absent)*. C'est la convention des API REST.

## Ce qui m'a demandé le plus de réflexion

Le bonus A (`compterParStatut`) m'a obligé à sortir du réflexe
« reduce = addition ». Voir l'accumulateur comme un objet qu'on
mute au fil du parcours, plutôt qu'un nombre qu'on remplace à
chaque tour, c'est un changement de représentation mentale. La
difficulté n'est pas la syntaxe,  c'est de se dire *quel est le
type de l'accumulateur ?* avant d'écrire quoi que ce soit.

Le second point de vigilance, c'est le `??` de la fonction 3 : j’ai tellement l’habitude  que `find` renvoie l'élément trouvé que
j’oublie qu'il renvoie `undefined` en cas d'échec, pas `null`. Le
commentaire dans le test m'a mis sur la piste.
