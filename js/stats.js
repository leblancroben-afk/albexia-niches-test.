/**
 * Compteurs Albexia : chargements de fiche et clics par outil.
 * Aucun stockage dans le navigateur, aucun identifiant de visiteur, donc aucun consentement requis.
 * Une vue = un chargement de fiche (pas de dédoublonnage).
 */
const WORKER_STATS = 'https://albexia-paiement.leblancroben.workers.dev/stats';

function envoyer(charge) {
  fetch(WORKER_STATS, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(charge),
    keepalive: true,
  }).catch(() => {});
}

/** À appeler à chaque chargement de fiche outil. */
export function suivreVue(outilId) {
  envoyer({ outil_id: outilId, type: 'vue' });
}

/** À appeler sur chaque clic vers le site de l'outil. */
export function suivreClic(outilId, source = 'autre') {
  envoyer({ outil_id: outilId, type: 'clic', source });
}
