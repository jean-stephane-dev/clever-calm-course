const conteneur = document.getElementById('liste-formations');
const zoneAvantages = document.getElementById('avantages');

function formater(montant) {
  return montant.toLocaleString('fr-FR') + ' Ar';
}

function creerParagraphe(texte, classe) {
  const p = document.createElement('p');
  p.textContent = texte;
  if (classe) p.className = classe;
  return p;
}

fetch('data/formations.json')
  .then(function (reponse) {
    if (!reponse.ok) throw new Error('Fichier introuvable');
    return reponse.json();
  })
  .then(function (donnees) {
    conteneur.textContent = '';

    donnees.formations.forEach(function (f) {
      const carte = document.createElement('article');
      carte.className = 'carte';

      const titre = document.createElement('h2');
      titre.textContent = f.nom;
      carte.appendChild(titre);

      const dureeTotale = f.niveaux * f.duree_par_niveau_mois;
      const coutTotal = f.niveaux * f.prix_par_niveau_ar;

      carte.appendChild(creerParagraphe(f.niveaux + ' niveaux de ' + f.duree_par_niveau_mois + ' mois'));
      carte.appendChild(creerParagraphe('Durée totale : ' + dureeTotale + ' mois'));
      carte.appendChild(creerParagraphe(formater(f.prix_par_niveau_ar) + ' par niveau', 'prix'));
      carte.appendChild(creerParagraphe('Les 3 niveaux : ' + formater(coutTotal)));

      conteneur.appendChild(carte);
    });

    if (donnees.avantages && donnees.avantages.length > 0) {
      const titreAv = document.createElement('h2');
      titreAv.textContent = 'Aussi au programme';
      zoneAvantages.appendChild(titreAv);

      const liste = document.createElement('ul');
      donnees.avantages.forEach(function (a) {
        const li = document.createElement('li');
        li.textContent = a;
        liste.appendChild(li);
      });
      zoneAvantages.appendChild(liste);
    }
  })
  .catch(function () {
    conteneur.textContent = 'Les formations ne sont pas disponibles pour le moment. Veuillez réessayer plus tard.';
  });