/* ══════════════════════════════════════════════════════════════════
   edu-langue.js — langue FR / NL des pages de l'espace membre Educpass
   2026-11-30 (Marc) : traduction néerlandaise, pages de l'espace membre
   ------------------------------------------------------------------
   Choix de la langue (même règle que parrainage.html / visites-classes.html) :
     1) ?lang=fr|nl dans l'adresse
     2) sinon la langue mémorisée (localStorage « edu_lang », partagée avec l'accueil)
     3) sinon la langue du téléphone / navigateur (néerlandais → NL)
     ?pays=FR (France) force toujours le français.
   Dans les pages :
     T('texte FR', 'tekst NL')           → texte dans la bonne langue (JavaScript)
     traduireErr(message)               → message d'erreur du serveur traduit
     data-nl="…"                        → contenu HTML remplacé en NL
     data-nl-ph / data-nl-aria / data-nl-title / data-nl-value → attributs
     <html data-nl-titre="…">           → titre de l'onglet en NL
     <nav class="edu-langues"></nav>    → boutons FR | NL
     EDU_appliquer()                    → à appeler juste après le contenu HTML,
                                          avant les scripts de la page
   ══════════════════════════════════════════════════════════════════ */
(function(){
  var q = new URLSearchParams(location.search);
  var paysFR = /^fr/i.test(q.get('pays') || '');
  var l = (q.get('lang') || '').toLowerCase();
  var memo = '';
  try{ memo = (localStorage.getItem('edu_lang') || '').toLowerCase(); }catch(e){}
  if(l !== 'fr' && l !== 'nl') l = memo;
  if(l !== 'fr' && l !== 'nl' && l !== 'de') l = /^nl/i.test(navigator.language || '') ? 'nl' : 'fr';
  if(paysFR) l = 'fr';
  // l'allemand n'existe pas encore pour ces pages : on affiche le français sans écraser le choix « de »
  var affiche = (l === 'nl') ? 'nl' : 'fr';
  if(l === 'fr' || l === 'nl'){ try{ localStorage.setItem('edu_lang', l); }catch(e){} }
  window.EDU_LANG = affiche;
  window.EDU_PAYS_FR = paysFR;
  if(affiche === 'nl') document.documentElement.lang = 'nl';
})();

window.T = function(fr, nl){ return window.EDU_LANG === 'nl' ? nl : fr; };

/* Messages d'erreur renvoyés par le serveur (Worker educpass-profs-proxy v27) */
window.EDU_ERR_NL = {
  'Identifiant ou mot de passe incorrect.':'Gebruikersnaam of wachtwoord onjuist.',
  'Identifiant et mot de passe sont obligatoires':'Gebruikersnaam en wachtwoord zijn verplicht.',
  'Identifiant obligatoire':'Gebruikersnaam is verplicht.',
  'Adresse e-mail invalide.':'Ongeldig e-mailadres.',
  'Adresse email invalide.':'Ongeldig e-mailadres.',
  'Aucune modification à enregistrer.':'Geen wijzigingen om op te slaan.',
  'Champs obligatoires manquants ou invalides':'Verplichte velden ontbreken of zijn ongeldig.',
  'Compte introuvable.':'Account niet gevonden.',
  'Coupon inconnu.':'Onbekende coupon.',
  "Ce coupon n'est plus proposé par le partenaire.":'Deze coupon wordt niet meer aangeboden door de partner.',
  'Ce coupon a été modifié par le partenaire : merci de fermer puis de rouvrir le coupon.':'Deze coupon werd door de partner gewijzigd: sluit de coupon en open hem opnieuw.',
  'Ce partenaire ne participe pas encore aux visites de classes Educpass.':'Deze partner doet nog niet mee aan de Educpass-klasbezoeken.',
  'Date de visite invalide.':'Ongeldige bezoekdatum.',
  'Heure de rendez-vous invalide.':'Ongeldig afspraakuur.',
  'Demande déjà en cours, merci de patienter quelques secondes.':'Er loopt al een aanvraag, even geduld.',
  'Demande invalide':'Ongeldige aanvraag.',
  'Données de paiement incomplètes.':'Betaalgegevens onvolledig.',
  'Enregistrement impossible, merci de réessayer.':'Opslaan niet gelukt, probeer het opnieuw.',
  'Envoyez un PDF ou une photo (JPG, PNG).':'Stuur een pdf of een foto (JPG, PNG).',
  'Fichier trop lourd (4,5 Mo maximum).':'Bestand te groot (maximaal 4,5 MB).',
  'Formule introuvable.':'Formule niet gevonden.',
  'Merci de choisir une formule.':'Kies een formule.',
  "Cette formule n'est pas reconnue côté serveur (référence ou prix manquant).":'Deze formule wordt niet herkend (referentie of prijs ontbreekt).',
  'Identifiant de paiement invalide.':'Ongeldige betalingsreferentie.',
  "Il n'y a plus de code disponible pour ce partenaire pour le moment. Merci de contacter le secrétariat d'Educpass.":'Er zijn momenteel geen codes meer beschikbaar voor deze partner. Neem contact op met het secretariaat van Educpass.',
  "Indiquez l'école et la classe.":'Vul de school en de klas in.',
  'Lecture impossible pour le moment.':'Lezen momenteel niet mogelijk.',
  'Le montant calculé est nul — merci de contacter Educpass directement pour ce cas.':'Het berekende bedrag is nul — neem hiervoor rechtstreeks contact op met Educpass.',
  'Le nouveau mot de passe doit contenir au moins 6 caractères.':'Het nieuwe wachtwoord moet minstens 6 tekens bevatten.',
  'Lien invalide.':'Ongeldige link.',
  'Matricule ou adresse e-mail incorrect.':'Stamboeknummer of e-mailadres onjuist.',
  "Merci d'indiquer Madame ou Monsieur.":'Kies mevrouw of meneer.',
  'Mot de passe actuel et nouveau mot de passe sont obligatoires.':'Huidig en nieuw wachtwoord zijn verplicht.',
  'Mot de passe actuel incorrect.':'Huidig wachtwoord onjuist.',
  'Non autorisé':'Niet toegestaan.',
  'Numéro de GSM invalide.':'Ongeldig gsm-nummer.',
  'Numéro de matricule ou nom incorrect.':'Stamboeknummer of naam onjuist.',
  'Partenaire inconnu.':'Onbekende partner.',
  'Partenaire introuvable.':'Partner niet gevonden.',
  'Pays invalide.':'Ongeldig land.',
  'Pièces jointes refusées : 10 fichiers maximum (PDF, JPG ou PNG), 7 Mo au total.':'Bijlagen geweigerd: maximaal 10 bestanden (pdf, JPG of PNG), 7 MB in totaal.',
  'Prénom, nom et adresse e-mail valide obligatoires.':'Voornaam, naam en een geldig e-mailadres zijn verplicht.',
  'Service momentanément indisponible, merci de réessayer.':'Dienst tijdelijk niet beschikbaar, probeer het opnieuw.',
  'Session invalide (N° membre manquant), merci de vous reconnecter.':'Ongeldige sessie (lidnummer ontbreekt), log opnieuw in.',
  'Session invalide ou expirée, merci de vous reconnecter.':'Ongeldige of verlopen sessie, log opnieuw in.',
  "Trop d'essais, merci de réessayer dans une heure.":'Te veel pogingen, probeer het over een uur opnieuw.',
  "Trop d'inscriptions envoyées, réessayez plus tard.":'Te veel inschrijvingen verstuurd, probeer het later opnieuw.',
  'Trop de demandes envoyées, réessayez plus tard.':'Te veel aanvragen verstuurd, probeer het later opnieuw.',
  'Trop de messages envoyés, réessayez plus tard.':'Te veel berichten verstuurd, probeer het later opnieuw.',
  'Trop de requêtes, réessayez plus tard.':'Te veel aanvragen, probeer het later opnieuw.',
  'Trop de tentatives, merci de réessayer plus tard.':'Te veel pogingen, probeer het later opnieuw.',
  'Trop de tentatives, réessayez plus tard.':'Te veel pogingen, probeer het later opnieuw.',
  'Visite inconnue.':'Onbekend bezoek.',
  'Visite introuvable.':'Bezoek niet gevonden.',
  "Cette visite n'est pas la vôtre.":'Dit bezoek is niet van jou.',
  "Cette visite date de plus d'un an.":'Dit bezoek is meer dan een jaar geleden.',
  "La date de visite ne peut pas être dans le futur : annoncez la visite le jour même, à l'accueil.":'De bezoekdatum kan niet in de toekomst liggen: meld het bezoek op de dag zelf aan het onthaal.',
  'Votre adresse e-mail est nécessaire pour recevoir le billet : merci de la compléter dans « Gérer mon compte ».':'Je e-mailadres is nodig om het ticket te ontvangen: vul het aan in « Mijn account beheren ».',
  "Votre cotisation n'est pas à jour : ce coupon n'est pas disponible.":'Je lidgeld is niet in orde: deze coupon is niet beschikbaar.',
  "Votre cotisation n'est pas à jour.":'Je lidgeld is niet in orde.',
  'Vérification impossible pour le moment.':'Controle momenteel niet mogelijk.',
  'Attribution des codes en cours, merci de réessayer dans quelques secondes.':'De codes worden toegekend, probeer het over enkele seconden opnieuw.',
  "Les prix des accompagnants ne sont pas encore fixés pour ce partenaire. Merci de contacter le secrétariat d'Educpass.":'De prijzen voor begeleiders zijn voor deze partner nog niet vastgelegd. Neem contact op met het secretariaat van Educpass.',
  'Les inscriptions en ligne ne sont pas ouvertes pour cet événement.':'De online inschrijvingen voor dit evenement zijn niet open.',
  'Accompagnant incomplet : nom, prénom et date de naissance valides obligatoires.':'Begeleider onvolledig: naam, voornaam en een geldige geboortedatum zijn verplicht.',
  'La boutique est réservée aux membres en ordre de cotisation.':'De shop is voorbehouden aan leden die hun lidgeld betaald hebben.',
  'Si un compte existe avec cet identifiant, un email contenant un lien de réinitialisation vient de vous être envoyé (valable 1 heure).':'Als er een account met deze gebruikersnaam bestaat, hebben we je net een e-mail gestuurd met een link om je wachtwoord opnieuw in te stellen (1 uur geldig).',
  'Ce lien de réinitialisation est invalide ou a expiré. Merci de refaire une demande.':'Deze link is ongeldig of verlopen. Vraag een nieuwe link aan.',
  'Mot de passe modifié avec succès. Vous pouvez maintenant vous connecter.':'Wachtwoord gewijzigd. Je kunt nu inloggen.',
  'Mot de passe modifié avec succès.':'Wachtwoord gewijzigd.',
  'Réponse illisible du serveur.':'Onleesbaar antwoord van de server.',
  'Réponse invalide du serveur.':'Ongeldig antwoord van de server.'
};
window.traduireErr = function(m){
  m = String(m == null ? '' : m);
  if(window.EDU_LANG !== 'nl' || !m) return m;
  if(window.EDU_ERR_NL[m]) return window.EDU_ERR_NL[m];
  var x;
  if((x = m.match(/^Trop de tentatives\. Réessayez dans (\d+) minute\(s\)\.$/))) return 'Te veel pogingen. Probeer het over ' + x[1] + ' minu(u)t(en) opnieuw.';
  if((x = m.match(/^La visite doit avoir lieu en (\d{4}) \(un coupon par année civile\)\.$/))) return 'Het bezoek moet plaatsvinden in ' + x[1] + ' (één coupon per kalenderjaar).';
  if((x = m.match(/^La demande doit être faite au moins (\d+) heures avant la visite : première date possible le (.+)\.$/))) return 'De aanvraag moet minstens ' + x[1] + ' uur vóór het bezoek gebeuren: eerste mogelijke datum ' + x[2] + '.';
  if((x = m.match(/^Il faut au moins (\d+) élèves pour une visite de classe\.$/))) return 'Er zijn minstens ' + x[1] + ' leerlingen nodig voor een klasbezoek.';
  if((x = m.match(/^Les inscriptions sont clôturées depuis le (.+)\.$/))) return 'De inschrijvingen zijn afgesloten sinds ' + x[1] + '.';
  if((x = m.match(/^Votre cotisation (\d{4}) n'est pas en ordre\.$/))) return 'Je lidgeld ' + x[1] + ' is niet in orde.';
  if((x = m.match(/^Maximum (\d+) accompagnants\.$/))) return 'Maximaal ' + x[1] + ' begeleiders.';
  if((x = m.match(/^Vous êtes déjà inscrit\(e\) à cet événement \(réservation (.+)\)\.?$/))) return 'Je bent al ingeschreven voor dit evenement (reservatie ' + x[1] + ').';
  if((x = m.match(/^Cette visite est déjà traitée \((.+)\)\.?$/))) return 'Dit bezoek is al verwerkt (' + x[1] + ').';
  if((x = m.match(/^Cette visite \(même partenaire, même jour, même classe\) est déjà enregistrée : (.+)$/))) return 'Dit bezoek (zelfde partner, zelfde dag, zelfde klas) is al geregistreerd: ' + x[1];
  if((x = m.match(/^Enregistrement impossible \((.*)\)\.?$/))) return 'Opslaan niet gelukt (' + x[1] + ').';
  if((x = m.match(/^Commande impossible pour le moment \((\d+)\)\.$/))) return 'Bestellen momenteel niet mogelijk (' + x[1] + ').';
  if((x = m.match(/^Erreur (\d+)\.?$/))) return 'Fout ' + x[1] + '.';
  if(/^Trop d/.test(m)) return 'Te veel pogingen, probeer het later opnieuw.';
  if(/^Impossible de contacter/.test(m)) return 'Dienst tijdelijk niet beschikbaar, probeer het opnieuw.';
  return m;
};

/* Applique les textes NL du HTML (data-nl…) et dessine les boutons FR | NL */
window.EDU_appliquer = function(){
  var nl = window.EDU_LANG === 'nl';
  document.querySelectorAll('.edu-langues').forEach(function(box){
    if(window.EDU_PAYS_FR){ box.hidden = true; return; }
    box.innerHTML = ['fr','nl'].map(function(l){
      var u = new URLSearchParams(location.search); u.set('lang', l);
      var actif = l === window.EDU_LANG;
      return '<a href="?' + u.toString() + location.hash + '" lang="' + l + '"' + (actif ? ' class="actif" aria-current="true"' : '') + '>' + l.toUpperCase() + '</a>';
    }).join('');
  });
  // liens de retour vers l'accueil : on garde la langue choisie
  document.querySelectorAll('a[href="ACCUEIL.html"]').forEach(function(a){
    a.href = 'ACCUEIL.html' + (window.EDU_PAYS_FR ? '?pays=FR' : '?lang=' + window.EDU_LANG);
  });
  if(!nl) return;
  var t = document.documentElement.getAttribute('data-nl-titre'); if(t) document.title = t;
  document.querySelectorAll('[data-nl]').forEach(function(e){ e.innerHTML = e.getAttribute('data-nl'); });
  document.querySelectorAll('[data-nl-ph]').forEach(function(e){ e.placeholder = e.getAttribute('data-nl-ph'); });
  document.querySelectorAll('[data-nl-aria]').forEach(function(e){ e.setAttribute('aria-label', e.getAttribute('data-nl-aria')); });
  document.querySelectorAll('[data-nl-title]').forEach(function(e){ e.title = e.getAttribute('data-nl-title'); });
  document.querySelectorAll('[data-nl-value]').forEach(function(e){ e.value = e.getAttribute('data-nl-value'); });
};

/* Boutons FR | NL : même style partout (en-tête vert des pages) */
(function(){
  var css = '.edu-langues{display:flex;gap:4px;}'
    + '.edu-langues a{color:#fff;text-decoration:none;font-weight:700;font-size:12px;padding:4px 8px;border-radius:7px;border:1px solid rgba(255,255,255,.35);line-height:1.2;}'
    + '.edu-langues a.actif{background:#e8b04a;color:#0f2a20;border-color:#e8b04a;}';
  var st = document.createElement('style'); st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();
