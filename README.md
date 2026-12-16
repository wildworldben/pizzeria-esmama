# Pizzeria della Esma’Ma

Le site d’une pizzeria imaginaire, fait pour un projet de SES : une combinaison productive faiblement capitalistique, où tout est fait à la main. L’adresse, les horaires, les commandes et le paiement sont fictifs.

- **Le site** : https://wildworldben.github.io/pizzeria-esmama/
- **L’écran des commandes**, à afficher au tableau : https://wildworldben.github.io/pizzeria-esmama/pro.html, avec le code de l’équipe (il n’est pas dans ce dépôt, demande-le à Benjamin). Chaque appareil le demande une seule fois.
- **La page admin**, sur le téléphone de Benjamin : `admin.html`, avec un code secret qui n’est pas dans ce dépôt.

## La classe en direct

- **Le rush du samedi soir** : à la 10e commande de la séance, un sondage apparaît tout seul sur les téléphones (sans recharger). La classe choisit : acheter un 2e four (du capital, 4 000 € une seule fois) ou embaucher une 2e pizzaïola (du travail, 2 000 € par mois). Les votes s’affichent en direct au tableau, puis le coût en haut de l’écran.
- **Le salaire d’Axelle** : lancé depuis la page admin. La classe vote + 0 €, + 100 € ou + 300 € par mois. Avec + 0 €, Axelle fait grève une minute et plus personne ne peut commander.
- **Le ticket à gratter** : après chaque commande, un tiramisu offert, 1 € de réduction sur la commande suivante, un bisou de la mama… ou rien. Le tableau montre ce que ça coûte à Esma.
- **La livraison** : quand Benjamin livre une adresse précise, le téléphone du client vibre et affiche « Ta pizza est arrivée ! », même s’il a fermé son ticket. Au tableau, un bandeau « Commande livrée » s’affiche, et la carte de la commande passe à « Livrée à 15h09 ». Avec une indication vague, Benjamin se perd : rien n’est livré.
- **La tournée de Benjamin** : un mini-jeu de 30 secondes lancé depuis la page admin, chez tout le monde en même temps (téléphone et ordinateur). Le classement s’affiche au tableau.

Les montants sont inventés, mais plausibles.

## Pendant la présentation

1. Sur l’ordinateur de la classe, ouvre l’écran des commandes, tape le code de l’équipe (la première fois seulement) et clique sur **Lancer le service** (ça active aussi le son).
2. Sur la page admin, appuie deux fois sur **Nouvelle séance** : l’écran des commandes est vidé, et le rush, les votes et le mini-jeu repartent de zéro.
3. Les élèves scannent le QR code, composent leur pizza et commandent avec leur prénom ou un surnom.
4. Chaque commande arrive au tableau avec un bandeau « Nouvelle commande » et un petit ding. Clique sur un prénom pour voir toute la commande.
5. Le reste se pilote depuis la page admin : clôturer un vote, lancer le salaire d’Axelle, arrêter la grève, lancer le mini-jeu.

Avant le jour J, ouvre l’écran des commandes sur le Wi-Fi du lycée : le point en haut à gauche doit être vert, avec « En direct ». S’il reste orange ou rouge, le réseau bloque le service des commandes : connecte l’ordinateur au partage de connexion d’un téléphone.

## Comment les commandes arrivent

Les commandes passent par [ntfy](https://ntfy.sh), un logiciel libre de messages, sur le serveur public et gratuit `ntfy.hostux.net` (sans compte). Le téléphone y envoie la commande, l’écran des commandes la reçoit en direct. Le serveur garde les messages environ 12 heures. Le serveur officiel ntfy.sh n’est plus utilisé : depuis le 16 décembre 2026, il refuse les messages envoyés depuis une page web. Les votes, la grève et le mini-jeu passent par un 2e fil, à côté de celui des commandes.

Le serveur limite chaque connexion Internet (chaque adresse IP) : 17 280 messages par jour (une commande, un vote, un score ou une livraison, c’est un message), et 200 demandes d’un coup, puis une de plus toutes les 5 secondes. Sur le Wi-Fi du lycée, toute la classe partage la même connexion : si tout le monde recharge la page en même temps, ça peut coincer quelques secondes. C’est un serveur tenu par des bénévoles, sans garantie : teste une commande le matin de la présentation.

C’est un service public : quelqu’un qui lit le code de la page pourrait voir ou envoyer des commandes, et même des votes ou des ordres de la page admin (le code de l’équipe et le code admin cachent les pages, ils ne protègent pas le fil). C’est pour ça que le site ne demande qu’un prénom (ou un surnom) et un quartier, jamais d’adresse, et que le paiement est une simulation.

## Modifier le site

Les fichiers à modifier sont dans `src/` :

- `src/template.html` : le site (composer sa pizza, panier, commande, sondages, ticket à gratter, mini-jeu) ;
- `src/pro.html` : l’écran des commandes ;
- `src/admin.html` : la page admin ;
- `src/build.py` : assemble les trois pages en fichiers autonomes, avec les polices, le logo et le code intégrés.

Après une modification, lance `python3 src/build.py` : il réécrit `index.html`, `pro.html` et `admin.html`. Envoie-les ensuite sur GitHub.

## Crédits

- Polices Patrick Hand SC et Fredoka, sous licence SIL Open Font License 1.1 (textes dans `src/fonts/`).
- Générateur de QR code : qrcode-generator de Kazuhiko Arase, sous licence MIT. « QR Code » est une marque déposée de DENSO WAVE INCORPORATED.
