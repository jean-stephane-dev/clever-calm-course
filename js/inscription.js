const formulaires = document.querySelectorAll('.formulaire');

formulaires.forEach(function (formulaire) {
  formulaire.addEventListener('submit', function (evenement) {
    evenement.preventDefault();

    const statut = formulaire.querySelector('.statut');
    statut.textContent = "L'envoi n'est pas encore activé sur ce site. Veuillez contacter le centre par téléphone.";
  });
});