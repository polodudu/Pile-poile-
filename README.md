# Pile-Poil

Jeu d'ambiance entre amis. Une cible est cachée sur un cadran entre deux extrêmes : quelqu'un donne un indice, les autres cherchent la cible avec l'aiguille.

**Jouer : https://polodudu.github.io/Pile-poile-/**

- **Chacun son téléphone** : une personne crée la partie, les autres rejoignent avec un lien, un QR code ou un code de 5 lettres. Pas de compte, rien à installer.
- **Un seul téléphone** : on se le passe de main en main.
- Trois modes : en équipes, chacun pour soi, duel de prénoms.
- Manches spéciales, mode apéro en option, packs de cartes à créer soi-même.

## Comment ça marche

Tout le jeu tient dans `index.html`. À plusieurs, le téléphone qui a créé la partie la fait tourner. Les téléphones se parlent par plusieurs relais MQTT publics et gratuits, avec des messages chiffrés par une clé tirée du code de la partie. Rien n'est enregistré sur un serveur.

Si les téléphones ne se voient pas, ouvrir le jeu avec `?relais` à la fin de l'adresse : la partie affiche en bas de l'écran les relais joints.

Le site s'affiche depuis la branche `gh-pages`. Chaque mise à jour part donc sur `main` et sur `gh-pages`.

Si l'adresse du site change, il faut mettre à jour l'image d'aperçu (`og:image`) dans `index.html`.

Polices embarquées : Bagel Fat One et Figtree (licence OFL).
