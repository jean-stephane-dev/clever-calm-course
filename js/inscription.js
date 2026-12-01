const formulaires = document.querySelectorAll('.formulaire');

formulaires.forEach(function (formulaire) {
  const statut = formulaire.querySelector('.statut');
  const bouton = formulaire.querySelector('button[type="submit"]');

  formulaire.addEventListener('submit', function (evenement) {
    evenement.preventDefault();

    statut.className = 'statut';
    statut.textContent = 'Envoi en cours...';
    bouton.disabled = true;

    fetch(formulaire.action, {
      method: 'POST',
      body: new FormData(formulaire),
      headers: { 'Accept': 'application/json' }
    })
      .then(function (reponse) {
        if (!reponse.ok) throw new Error('Envoi refusé');
        formulaire.reset();
        statut.className = 'statut succes';
        statut.textContent = 'Merci, votre demande a bien été envoyée. Le centre vous répondra bientôt.';
      })
      .catch(function () {
        statut.className = 'statut';
        statut.textContent = "L'envoi a échoué. Veuillez réessayer plus tard ou contacter directement le centre.";
      })
      .finally(function () {
        bouton.disabled = false;
      });
  });
})