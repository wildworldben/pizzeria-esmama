# Pizzeria della Esma’Ma

Le site d’une pizzeria imaginaire, fait pour un projet de SES : une combinaison productive faiblement capitalistique, où tout est fait à la main. L’adresse, les horaires, les commandes et le paiement sont fictifs.

- **Le site** : https://wildworldben.github.io/pizzeria-esmama/
- **L’écran des commandes**, à afficher au tableau : https://wildworldben.github.io/pizzeria-esmama/pro.html, avec le code de l’équipe (il n’est pas dans ce dépôt, demande-le à Benjamin). Chaque appareil le demande une seule fois.
- **La page admin**, sur le téléphone de Benjamin : `admin.html`, à ouvrir avec le lien admin ou le code admin (ni l’un ni l’autre ne sont dans ce dépôt). Le code n’est demandé qu’une fois par appareil.

## La classe en direct

- **Le rush du samedi soir** : à la 10e commande de la séance, un sondage apparaît tout seul sur les téléphones (sans recharger). La classe choisit : acheter un 2e four (du capital, 4 000 € une seule fois) ou embaucher une 2e pizzaïola (du travail, 2 000 € par mois). Les votes s’affichent en direct au tableau, puis le coût en haut de l’écran.
- **Le salaire d’Axelle** : lancé depuis la page admin. La classe vote + 0 €, + 100 € ou + 300 € par mois. Avec + 0 €, Axelle fait grève une minute et plus personne ne peut commander.
- **Le ticket à gratter** : après chaque commande, un tiramisu offert, 1 € de réduction sur la commande suivante, un bisou de la mama… ou rien. Le tableau montre ce que ça coûte à Esma.
- **La livraison** : quand Benjamin livre une adresse précise, le téléphone du client vibre et affiche « Ta pizza est arrivée ! », même s’il a fermé son ticket. Au tableau, un bandeau « Commande livrée » s’affiche, et la carte de la commande passe à « Livrée à 15h09 ». Avec une indication vague, Benjamin se perd : rien n’est livré.
- **La tournée de Benjamin** : un mini-jeu de 30 secondes, lancé depuis la page admin, chez tout le monde en même temps (téléphone et ordinateur) : en scooter, Benjamin livre le plus de pizzas possible dans Strasbourg, la nuit. Le classement s’affiche au tableau.
- **Les comptes de la pizzeria** : au tableau, clique sur le chiffre d’affaires (« Voir les comptes »). Tout y est, en direct : les pizzas, les boissons et les desserts vendus, le chiffre d’affaires, les consommations intermédiaires, la valeur ajoutée, les salaires, l’usure des machines et le bénéfice d’Esma, avec les choix de la classe.
- **Fin de l’activité** : le bouton tout en bas de la page admin. Les commandes s’arrêtent sur tous les téléphones, et le tableau présente les comptes en 3 étapes : « Devinez » (20 secondes pour deviner le bénéfice), « Les comptes », puis « Votre choix » (le travail et les machines). Les téléphones affichent ensuite les chiffres de la classe.

Les montants sont inventés, mais plausibles.

## Avant la présentation

- **Avant le jour J**, ouvre l’écran des commandes sur le Wi-Fi du lycée : le point en haut à gauche doit être vert, avec « En direct · 2 serveurs sur 2 » (« 1 serveur sur 2 » marche aussi). S’il reste orange ou rouge, le réseau bloque le service des commandes : connecte l’ordinateur au partage de connexion d’un téléphone.
- **Le matin de la présentation**, sur la page admin, carte « Les écrans » : appuie sur **Tester la connexion**. Le test envoie un message à chaque serveur (il ne change rien sur les écrans) et affiche par exemple « Serveur 1 (ntfy.hostux.net) : OK, aller-retour 0,4 s ». Si un serveur « ne répond pas », le site marche quand même avec l’autre : refais le test un peu plus tard (s’il était seulement en panne, l’en-tête repasse tout seul à « 2 serveurs sur 2 » quand il revient). Si aucun des deux ne répond, vérifie la connexion Internet.
- **Après une mise à jour du site**, recharge les pages déjà ouvertes (écran des commandes, page admin, téléphones) : sinon elles gardent l’ancienne version.

## Pendant la présentation

1. Sur l’ordinateur de la classe, ouvre l’écran des commandes, tape le code de l’équipe (la première fois seulement) et clique sur **Lancer le service** (ça active aussi le son).
2. Sur la page admin, appuie deux fois sur **Nouvelle séance** : l’écran des commandes est vidé, et le rush, les votes et le mini-jeu repartent de zéro.
3. Les élèves scannent le QR code, composent leur pizza et commandent avec leur prénom ou un surnom.
4. Chaque commande arrive au tableau avec un bandeau « Nouvelle commande » et un petit ding. Clique sur un prénom pour voir toute la commande.
5. Le reste se pilote depuis la page admin : clôturer un vote, lancer le salaire d’Axelle, arrêter la grève, lancer le mini-jeu.
6. Pour finir : annonce « Dernières commandes ! », attends 30 secondes, puis appuie deux fois sur **Fin de l’activité**, tout en bas de la page admin (le bouton est grisé pendant un vote ou une partie du mini-jeu : attends la fin, ou clôture le vote, ou arrête la partie). Le tableau affiche les comptes ; les flèches du clavier (ou les boutons) font passer d’une étape à l’autre. En cas d’erreur, **Rouvrir les commandes** annule la fin.

## Comment les comptes sont calculés

Chaque produit du site a un prix d’achat, plus bas que son prix de vente (la burrata coûte cher, les oignons presque rien). Ces prix ne s’affichent pas un par un : ils servent à calculer ce que chaque commande a coûté, selon ce que le client a vraiment mis sur sa pizza.

- **Chiffre d’affaires** : tout ce que les clients ont payé.
- **Consommations intermédiaires** : ce que la pizzeria achète à d’autres entreprises pour produire. Les ingrédients, les boissons, les cartons, l’énergie du four, l’essence du scooter, les tiramisus offerts, et le loyer et les factures (2 000 € par mois).
- **Valeur ajoutée** = chiffre d’affaires − consommations intermédiaires. C’est la richesse créée par la pizzeria.
- **Salaires** : 4 salariés à 2 000 € par mois, cotisations comprises. Esma n’a pas de salaire : elle vit du bénéfice.
- **Usure des machines** : le four (4 000 €), le scooter (3 000 €) et la borne (2 500 €) durent 5 ans, soit 158 € par mois.
- **Bénéfice d’Esma** = valeur ajoutée − salaires − usure des machines. On ne compte ni TVA ni impôts.

Les salaires, le loyer et les machines se paient au mois, alors qu’une séance dure une heure. La pizzeria vend 2 000 pizzas par mois : chaque pizza vendue paie donc sa part (4 € de salaires, 1 € de loyer, 8 centimes de machines).

**Travail et machines.** Chaque mois, le travail coûte 8 000 € et l’usure des machines 158 € : sur 100 € de salaires et d’usure des machines, 98,10 € vont au travail et 1,90 € aux machines. Avec le 2e four : 97,30 € et 2,70 €. Avec la 2e pizzaïola : 98,40 € et 1,60 €. Ça bouge à peine, et c’est normal : un four à 4 000 € sert 5 ans (67 € par mois), une pizzaïola coûte 2 000 € tous les mois. La pizzeria reste faiblement capitalistique dans les deux cas.

Si le professeur demande :

- *Pourquoi le four n’est pas une consommation intermédiaire ?* La farine disparaît dans la pizza ; le four, lui, reste et sert 5 ans. C’est du capital : on ne compte que son usure.
- *Pourquoi les canettes en sont une ?* On les achète pour les revendre. Notre valeur ajoutée sur une canette, c’est la différence entre le prix de vente et le prix d’achat.
- *Pourquoi le bénéfice est élevé ?* Il est compté avant impôts, et il paie aussi le travail d’Esma.
- *98 % de quoi ?* Du coût des deux facteurs de production (salaires et usure des machines). Ce n’est pas le partage de la valeur ajoutée.

## Comment les commandes arrivent

Les commandes passent par [ntfy](https://ntfy.sh), un logiciel libre de messages, sur deux serveurs publics et gratuits à la fois (sans compte) : `ntfy.hostux.net` et `ntfy.adminforge.de`. Chaque message part sur les deux ; chaque écran écoute les deux et ne garde chaque message qu’une fois. Les votes, la grève, le mini-jeu et la fin de l’activité passent de la même façon.

**Pourquoi deux serveurs.** Ce sont des serveurs tenus par des bénévoles, sans garantie. Avec un seul, s’il tombe (ou s’il se met à refuser les pages web, comme le serveur officiel ntfy.sh), plus rien ne passe pendant la présentation. Avec deux, il suffit que l’un réponde : la commande est « bien arrivée en cuisine » dès que l’un des deux l’a acceptée, et la copie destinée à l’autre repart toute seule quand il revient (pendant 1 heure au plus, voir « Les messages »). Il n’y a pas de bascule : les deux servent tout le temps.

**Ce que ça change à l’écran.** En haut de l’écran des commandes et de la page admin : « En direct · 2 serveurs sur 2 », ou « En direct · 1 serveur sur 2 » si l’un ne répond plus, ou refuse ce que la page lui envoie (tout marche quand même ; en passant la souris sur le point, on voit lequel et pourquoi). « Envoi en attente… » n’apparaît que si un geste n’est arrivé sur aucun des deux, « Hors ligne, nouvel essai… » si aucun ne répond. Sur le téléphone, « Connexion difficile » et l’échec avec « Réessayer » n’apparaissent que si les deux serveurs échouent.

## La même heure sur tous les écrans

Un message peut arriver en retard (réseau lent, panne d’un serveur). Pour que tous les écrans prennent quand même la même décision :

1. **Une horloge commune.** Chaque page règle son horloge sur l’heure d’un serveur, dès son ouverture.
2. **Chaque message porte son heure d’envoi.** L’appareil qui envoie un message y écrit l’heure de cette horloge. Le même message part sur les deux serveurs : tous les écrans y lisent la même heure.
3. **C’est l’heure d’envoi qui décide, pas l’heure d’arrivée.** Un vote fait avant la fin compte, même s’il arrive un peu en retard. Le téléphone ferme le vote à la fin avec la même horloge : un « A voté ! » est donc un vote qui compte (sauf dans les cas de la liste « Limites »).
4. **Le retard a une limite : 12 secondes.** Un vote, une clôture ou un lancement de sondage qui arrive sur un serveur plus de 12 secondes après son envoi est daté de son arrivée moins 12 secondes. Un vote qui arrive plus de 12 secondes après la fin ne compte donc plus, et une clôture (« Clôturer le vote ») qui arrive plus de 12 secondes après la fin ne change plus rien. Ainsi, 12 secondes après la fin d’un vote (à l’heure de chaque serveur), son résultat ne change plus.
5. **Les comptes de la fin.** Une commande passée avant la fin de l’activité compte, même si elle arrive un peu en retard : la page admin attend quelques secondes, puis envoie aux téléphones les grands chiffres, avec la liste des commandes comptées et les choix de la classe. Le tableau compte alors les mêmes commandes, avec les mêmes choix. Si un vote vient de finir, la page admin attend 16 secondes après sa fin (les 12 secondes, plus une marge) : les chiffres arrivent quand même avant la fin des 20 secondes où la classe devine.

**Limites.** Ce qui peut encore arriver :

- **Réseau coupé** : un vote resté bloqué sur le téléphone et arrivé plus de 12 secondes après la fin ne compte pas, même si le téléphone affichait « A voté ! ».
- **Clôture juste avant un vote** : si l’admin appuie sur « Clôturer le vote » juste avant le vote d’un élève, et que sa clôture arrive moins de 12 secondes après ce vote, ce vote ne compte pas.
- **Horloges des serveurs pas tout à fait d’accord** : elles ont parfois quelques secondes d’écart. Un vote qui arrive juste avant la limite des 12 secondes peut alors compter sur un écran et pas sur un autre : ça dépend du serveur qui l’apporte en premier à chaque écran. Par exemple, si un serveur avance de 3 secondes, c’est le cas d’un vote arrivé entre 9 et 13 secondes environ après la fin (pendant 3 secondes).
- **Lancement bloqué** : si le lancement d’un sondage reste bloqué sur le téléphone de l’admin (réseau perdu) et n’arrive que dans les 12 premières secondes d’un autre sondage lancé entre-temps (par exemple le rush, lancé tout seul par le tableau), il prend sa place sur tous les écrans, quel que soit son retard : l’autre sondage disparaît, et les votes déjà faits pour lui ne comptent plus (de même pour une partie du mini-jeu). Arrivé plus tard, il est ignoré, sauf s’il arrive plus de 12 secondes après la fin de l’autre sondage : il s’ouvre alors, avec 12 secondes de vote en moins.
- **Deux séances à moins d’1 heure d’écart** : si un serveur refuse la copie d’une commande jusqu’à la fin d’une séance, le téléphone la garde et la renvoie quand le site y est ouvert, pendant 1 heure après la commande. Si elle arrive pendant la séance suivante, plus de 2 minutes après son début, elle y compte comme une nouvelle commande sur un écran qui n’a pas la commande d’origine (l’autre serveur ne lui répond pas, ou a perdu ses messages).
- **Commande très en retard** : une commande passée juste avant la fin de l’activité, mais arrivée après l’envoi des grands chiffres, n’est comptée nulle part (ni au tableau, ni sur les téléphones).
- **Réseau qui bloque le direct** : la page ne règle son horloge qu’à son premier envoi dont la réponse revient en moins d’une seconde. Avant, son horloge est celle de l’appareil, et ses messages partent sans heure : c’est l’heure d’arrivée sur le serveur qui compte (un vote fait juste avant la fin mais arrivé après ne compte pas). Et sur l’écran des commandes, une commande qui arrive pendant les premières secondes du chargement s’affiche, marquée « Nouvelle », mais sans ding ni bandeau.
- **Mise en veille** : sur certains appareils, l’horloge s’arrête pendant la veille. Au réveil, la page se règle sur le premier signal d’un serveur, même s’il arrive en retard, et peut retarder d’autant jusqu’au signal suivant (avec le direct, 45 secondes plus tard au plus).
- **Wi-Fi très chargé** : les signaux des serveurs arrivent en retard, et l’horloge des pages peut retarder d’environ 0,3 seconde.
- **Grands chiffres** : les 16 secondes d’attente suffisent si l’horloge d’un serveur ne retarde pas de plus de 2,5 secondes sur celle du serveur qui règle la page admin. Au-delà, un vote arrivé tout à la fin peut encore changer un résultat après l’envoi des chiffres ; les comptes gardent les choix envoyés.
- **Rush lancé au moment de la fin** : si le rush part tout seul dans la seconde même où l’on appuie la 2e fois sur « Fin de l’activité », le tableau et la page admin affichent quand même le résultat de ce vote une minute plus tard. Les comptes, eux, ne le prennent pas en compte : ils gardent les choix d’avant la fin.

## Détails techniques

**Les messages.** Chaque message porte un repère unique, le même sur les deux serveurs : c’est lui qui permet à chaque écran de ne le garder qu’une fois. Chaque serveur garde les messages environ 12 heures. Les votes, la grève, le mini-jeu et la fin de l’activité passent par un 2e fil, à côté de celui des commandes. Ce qui attend dans la boîte d’envoi d’un appareil (la copie d’une commande pour le serveur qui ne l’a pas encore, un vote, un score, une livraison, un geste du tableau ou de la page admin) repart tout seul, même si on recharge la page, mais pas plus d’1 heure après son heure d’envoi : plus vieux, c’est un message d’une séance passée, et il ne part plus (arrivé le lendemain, il pourrait sinon compter dans la nouvelle séance). L’appareil compare cette heure à l’horloge de la page. Tant qu’elle n’est pas réglée sur un serveur (au chargement), il la compare à l’heure de l’appareil, qui peut avancer : il laisse alors 6 heures au lieu d’1. Un message sans heure d’envoi repart quand même. Le serveur officiel ntfy.sh n’est plus utilisé : depuis le 16 décembre 2026, il refuse les messages envoyés depuis une page web.

**L’heure d’un message, exactement.**

- L’horloge d’une page est réglée sur un serveur : par le direct (à son ouverture, puis à chaque signal, toutes les 45 secondes), ou, si le réseau bloque le direct, par la réponse d’un envoi revenue en moins d’une seconde. Elle n’avance pas de plus d’une demi-seconde sur l’heure de ce serveur, sauf juste après un petit recalage (moins d’1,5 seconde) de l’heure de l’appareil lui-même, le temps de quelques signaux. Si ce serveur tombe en cours de route, la page suit l’autre en gardant l’écart entre les deux, s’il ne dépasse pas 1,5 seconde. Un signal (ou une réponse) en retard de plus d’1,5 seconde sur les précédents est ignoré ; moins en retard, il peut retarder l’horloge d’1,5 seconde au plus (1,67 seconde dans le pire cas), jusqu’au prochain signal à l’heure.
- L’heure d’envoi d’un message est celle de cette horloge, au dixième de seconde (arrondie vers le bas). Un appareil pas encore réglé envoie ses messages sans heure.
- Chaque écran borne cette heure par l’heure d’arrivée du message sur le serveur qui le lui apporte (en secondes entières, arrondie vers le bas) : au plus 5 secondes après ; au plus 12 secondes avant pour un vote, un lancement de sondage ou de partie, une clôture, la fin d’une grève ou l’arrêt d’une partie ; au plus 2 minutes avant pour le reste (commandes, nouvelle séance, fin de l’activité…). Sans heure d’envoi, c’est l’heure d’arrivée qui compte. Comme l’heure d’arrivée est arrondie à la seconde inférieure, « 12 secondes » peut aller jusqu’à presque 13 secondes.
- Chaque écran garde la première copie d’un message qui lui arrive (au chargement de la page, celle de la plus petite heure). Si un serveur avance de quelques secondes, sa copie d’un vote arrivé juste avant la limite est datée plus tard que celle de l’autre serveur : c’est la bande décrite dans « Limites ».
- Les grands chiffres attendent 16 secondes après la fin d’un vote, à l’horloge de la page admin : 12 secondes, plus 1 seconde au plus (l’heure du serveur arrondie), plus une demi-seconde (l’avance possible de l’horloge de l’admin, hors petit recalage de l’heure du téléphone) ; il reste 2,5 secondes pour l’écart entre les deux serveurs. Avec un serveur qui retarde de 2 secondes, la marge n’est plus que d’une demi-seconde.
- La liste des commandes comptées part avec les grands chiffres si elle tient dans le message (250 commandes au plus, et un message de moins de 3 500 caractères) ; sinon, le tableau compte les commandes par leur heure d’envoi, comme l’admin (seule une commande arrivée après l’envoi des grands chiffres peut alors faire une différence).
- On ne réduit pas les 12 secondes pour les lancements : les horloges des deux serveurs ont parfois quelques secondes d’écart, et un lancement un peu en retard n’aurait alors plus la même heure sur tous les écrans.

**Ce que les serveurs acceptent, pour chaque serveur et chaque connexion Internet (adresse IP).** 17 280 messages par jour sur chacun (une commande, un vote, un score ou une livraison, c’est un message, et il part une fois sur chaque serveur). Demandes : `ntfy.hostux.net` en accepte 200 d’un coup, puis une de plus toutes les 5 secondes ; `ntfy.adminforge.de` 60 d’un coup, puis une toutes les 5 secondes. Sur le Wi-Fi du lycée, toute la classe partage la même connexion : si tout le monde recharge la page en même temps, `ntfy.adminforge.de` peut refuser pendant quelques secondes ; l’autre serveur prend le relais, et les messages en retard repartent tout seuls.

**Sécurité.** Ce sont des services publics : quelqu’un qui lit le code de la page pourrait voir ou envoyer des commandes, et même des votes ou des ordres de la page admin (le code de l’équipe et le code admin cachent les pages, ils ne protègent pas le fil), et dater un message fabriqué jusqu’à 5 secondes dans le futur. C’est pour ça que le site ne demande qu’un prénom (ou un surnom) et un quartier, jamais d’adresse, et que le paiement est une simulation.

## Modifier le site

Les fichiers à modifier sont dans `src/` :

- `src/template.html` : le site (composer sa pizza, panier, commande, sondages, ticket à gratter), et le code partagé par les trois pages (les prix, les prix d’achat, les comptes, les deux serveurs et l’heure des messages) ;
- `src/jeu.html`, `src/jeu.css`, `src/jeu.js`, `src/jeu-regles.js` : le mini-jeu (l’affichage, puis les règles) ;
- `src/pro.html` : l’écran des commandes ;
- `src/admin.html` : la page admin ;
- `src/build.py` : assemble les trois pages en fichiers autonomes, avec les polices, le logo et le code intégrés.

Après une modification, lance `python3 src/build.py` : il réécrit `index.html`, `pro.html` et `admin.html`. Envoie-les ensuite sur GitHub.

## Crédits

- Polices Patrick Hand SC et Fredoka, sous licence SIL Open Font License 1.1 (textes dans `src/fonts/`).
- Générateur de QR code : qrcode-generator de Kazuhiko Arase, sous licence MIT. « QR Code » est une marque déposée de DENSO WAVE INCORPORATED.
