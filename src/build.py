"""Assemble les trois pages du site en fichiers autonomes (polices, logo et code intégrés).

- template.html -> ../index.html : le site client (composer, panier, commande)
- pro.html      -> ../pro.html   : l'écran pro qui reçoit les commandes en direct
- admin.html    -> ../admin.html : la page admin (téléphone) : séance, votes, grève, mini-jeu, fin de l'activité, test de la connexion
Le code commun (données, dessins, prix, comptes, envoi des commandes, direct de la classe sur les deux serveurs) est écrit une seule fois,
dans template.html entre les repères SHARED-START et SHARED-END, et recopié dans pro.html et admin.html.
Le mini-jeu du site est dans jeu.css, jeu.html, jeu-regles.js et jeu.js.
"""
import base64
import pathlib

here = pathlib.Path(__file__).parent


def uri(path, mime):
    return f"data:{mime};base64," + base64.b64encode((here / path).read_bytes()).decode()


ASSETS = {
    "__FONT_HAND__": uri("fonts/PatrickHandSC.woff2", "font/woff2"),
    "__FONT_UI__": uri("fonts/Fredokawght.woff2", "font/woff2"),
    "__LOGO__": uri("logo.webp", "image/webp"),
    "__FAV__": uri("favicon.png", "image/png"),
}


def fill(html):
    for key, val in ASSETS.items():
        assert html.count(key) >= 1, key
        html = html.replace(key, val)
    assert "__" not in html.replace("__proto__", ""), "placeholder left"
    return html


site = (here / "template.html").read_text(encoding="utf-8")
# le mini-jeu est écrit à part : ses fichiers sont recopiés dans le site, chacun à son repère (jeu-regles.js : les règles, jeu.js : l’affichage)
for key, names in {"/*@@JEU-CSS@@*/\n": ["jeu.css"], "<!--@@JEU-HTML@@-->\n": ["jeu.html"], "/*@@JEU-JS@@*/\n": ["jeu-regles.js", "jeu.js"]}.items():
    assert site.count(key) == 1, key
    site = site.replace(key, "".join((here / n).read_text(encoding="utf-8") for n in names))
start, end = "/*@@SHARED-START@@*/\n", "/*@@SHARED-END@@*/\n"
assert site.count(start) == 1 and site.count(end) == 1
shared = site[site.index(start) + len(start):site.index(end)]
site = site.replace(start, "").replace(end, "")

pro = (here / "pro.html").read_text(encoding="utf-8")
qrlib = (here / "qrcode.min.js").read_text(encoding="utf-8")
assert "</script" not in qrlib.lower()
for key, val in {"/*@@SHARED@@*/": shared, "/*@@QRLIB@@*/": qrlib}.items():
    assert pro.count(key) == 1, key
    pro = pro.replace(key, val)

admin = (here / "admin.html").read_text(encoding="utf-8")
assert admin.count("/*@@SHARED@@*/") == 1
admin = admin.replace("/*@@SHARED@@*/", shared)

for name, html in {"index.html": site, "pro.html": pro, "admin.html": admin}.items():
    out = here.parent / name
    out.write_text(fill(html), encoding="utf-8")
    print(out, f"{out.stat().st_size // 1024} KB")
