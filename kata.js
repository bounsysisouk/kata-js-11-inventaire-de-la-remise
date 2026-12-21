/* ═══════════════════════════════════════════════════════════
   KATA JS 11 — L'inventaire de La Remise
   ───────────────────────────────────────────────────────────
   Écris le corps des fonctions ci-dessous, dans l'ordre.
   Lance `npm test` pour voir où tu en es.
   Ne modifie ni donnees.js, ni kata.test.js.
   ═══════════════════════════════════════════════════════════ */


// ─── 1 ─── Renvoie un tableau contenant seulement les libellés des objets.
export function listerLibelles(objets) {
   return objets.map((objet) => objet.libelle)

};


// ─── 2 ─── Renvoie les objets dont le statut correspond à celui demandé.
export function filtrerParStatut(objets, statut) {
   return objets.filter((objet) => objet.statut === statut)

};


// ─── 3 ─── Renvoie l'objet qui porte cet id.
//           S'il n'existe pas, renvoie null.
export function trouverParId(objets, id) {
   return objets.find((objet) => objet.id === id) ?? null
};


// ─── 4 ─── Renvoie le poids total de tous les objets, arrondi à une décimale.
export function poidsTotal(objets) {
   const total = objets.reduce((acc, objet) => acc + objet.poidsKg, 0)
   return Math.round(total*10) / 10

};


// ─── BONUS A ─── Renvoie un objet qui compte les objets par statut.
//                 Forme attendue : { en_rayon: 3, vendu: 3, ... }
export function compterParStatut(objets) {
   return objets.reduce((acc, objet) => {
      acc[objet.statut] = (acc[objet.statut] || 0) +1
      return acc
   }, {})

}


// ─── BONUS B ─── Renvoie les objets triés du plus cher au moins cher,
//                 SANS modifier le tableau d'origine.
export function trierParPrix(objets) {
   return [...objets].sort((a, b) => b.prix - a.prix)

}
