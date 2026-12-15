# Pizzeria della Esma’Ma

Le site d’une pizzeria imaginaire, fait pour un projet de SES : une combinaison productive faiblement capitalistique, où tout est fait à la main. L’adresse, les horaires, les commandes et le paiement sont fictifs.

- **Le site** : https://wildworldben.github.io/pizzeria-esmama/
- **L’écran des commandes**, à afficher au tableau : https://wildworldben.github.io/pizzeria-esmama/pro.html

## Pendant la présentation

1. Sur l’ordinateur de la classe, ouvre l’écran des commandes et clique sur **Lancer le service** (ça active aussi le son).
2. Clique deux fois sur **Vider l’écran** pour enlever les commandes de test.
3. Les élèves scannent le QR code, composent leur pizza et commandent avec leur prénom ou un surnom.
4. Chaque commande arrive au tableau avec un bandeau « Nouvelle commande » et un petit ding. Clique sur un prénom pour voir toute la commande.

Avant le jour J, ouvre l’écran des commandes sur le Wi-Fi du lycée : le point en haut à gauche doit être vert, avec « En direct ». S’il reste orange ou rouge, le réseau bloque le service des commandes : connecte l’ordinateur au partage de connexion d’un téléphone.

## Comment les commandes arrivent

Les commandes passent par [ntfy.sh](https://ntfy.sh), un service gratuit et sans compte. Le téléphone y envoie la commande, l’écran des commandes la reçoit en direct. ntfy.sh garde les messages environ 12 heures.

C’est un service public : quelqu’un qui lit le code de la page pourrait voir ou envoyer des commandes. C’est pour ça que le site ne demande qu’un prénom (ou un surnom) et un quartier, jamais d’adresse, et que le paiement est une simulation.

## Modifier le site

Les fichiers à modifier sont dans `src/` :

- `src/template.html` : le site (composer sa pizza, panier, commande) ;
- `src/pro.html` : l’écran des commandes ;
- `src/build.py` : assemble les deux pages en fichiers autonomes, avec les polices, le logo et le code intégrés.

Après une modification, lance `python3 src/build.py` : il réécrit `index.html` et `pro.html`. Envoie-les ensuite sur GitHub.

## Crédits

- Polices Patrick Hand SC et Fredoka, sous licence SIL Open Font License 1.1 (textes dans `src/fonts/`).
- Générateur de QR code : qrcode-generator de Kazuhiko Arase, sous licence MIT. « QR Code » est une marque déposée de DENSO WAVE INCORPORATED.
